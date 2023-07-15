import React, { createContext, useContext, useEffect, useState } from "react";
import { insertItemIntoArray, updateArrayItemById } from "../utils/javascript";
import fireStore from "../utils/services";
import { nanoid } from "nanoid";

const ProjectContext = createContext()
const projectId = localStorage.getItem('current-project')

export function ProjectProvider({ children }) {
    const [projects, setProjects] = useState([])
    const [users, setUsers] = useState([])
    const [data, setData] = useState({})

    const getData = async (id) => {
        let res = await fireStore.getProject(id)
        if (res) setData(res)
        let res2 = await fireStore.getUsers()
        if (res2) setUsers(res2)
        // console.log("res=", res, "res2=", res2)
    }

    useEffect(() => {
        async function fetchData() {
            if (projectId) {
                await getData(projectId)
            }
        }
        fetchData()
    }, [])


    //projects
    async function createProject(values) {
        setProjects([...projects, values])
        return await fireStore.createProject(values)
    }

    async function setProjectId(id) {
        localStorage.setItem('current-project', id.toString())
        await getData(id)
    }

    async function updateProject(values) {
        setData({
            ...data,
            ...values
        })
        await fireStore.updateProject(projectId, values)
    }
    async function deleteProject() {
        setData({})
        await fireStore.deleteProject(projectId)
    }

    //issues
    async function createIssue(variables) {
        let dateNow = new Date()
        let issue = {
            ...variables,
            listPosition: -1,
            createdAt: dateNow.toISOString(),
            userIds: [],
            projectId,
            comments: []
        }
        let id = await fireStore.createIssue(issue)
        if (id) {
            issue = { ...issue, id }
            setData({
                ...data,
                issues: insertItemIntoArray(data.issues, issue, 0),
            })
        }
    }


    async function fetchIssue(issueId) {
        let issue = await fireStore.getIssue(issueId)
        return issue
    }

    async function deleteIssue(issueId) {
        let issues = data.issues.filter(i => i.id != issueId)
        setData({
            ...data,
            issues
        })
        await fireStore.deleteIssue(issueId)
    }

    async function optimisticUpdate(issueId, { updatedFields }) {
        setData({
            ...data,
            issues: updateArrayItemById(data.issues, issueId, updatedFields),
        })
        await fireStore.updateIssue(issueId, updatedFields)
    }

    //comments
    async function createComment({ body, issueId, userId }) {
        let dateNow = new Date()
        let user = users.find(({ id }) => id == userId)
        let object = {
            body,
            userId,
            createdAt: dateNow.toISOString(),
            updatedAt: dateNow.toISOString(),
            issueId,
            user: user,
            id: nanoid(5)
        }
        let issue = data.issues.find(({ id }) => id == issueId)
        let comments = issue.comments
        let updatedComments = insertItemIntoArray(comments, object, comments.length)

        await optimisticUpdate(issueId, { updatedFields: { comments: updatedComments } })
    }

    async function updateComment(issueId, commentId, body) {
        let issue = data.issues.find(({ id }) => id == issueId)
        let updatedComments = updateArrayItemById(issue.comments, commentId, { body })
        await optimisticUpdate(issueId, { updatedFields: { comments: updatedComments } })
    }
    async function deleteComment(issueId, commentId) {
        let issue = data.issues.find(({ id }) => id == issueId)
        let updatedComments = issue.comments.filter(i => i.id != commentId)
        await optimisticUpdate(issueId, { updatedFields: { comments: updatedComments } })
    }


    return (
        <ProjectContext.Provider value={{
            data, setData,
            optimisticUpdate,
            fetchIssue,
            deleteIssue,
            updateProject,
            createComment,
            createIssue,
            updateComment,
            deleteComment,
            createProject,
            setProjects,
            setProjectId,
            projects,
            users
        }}>
            {children}
        </ProjectContext.Provider>
    )
}


export const useProject = () => useContext(ProjectContext);