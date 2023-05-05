import React, { createContext, useContext, useEffect, useState } from "react";
import { insertItemIntoArray, updateArrayItemById } from "../utils/javascript";
import { nanoid } from 'nanoid'

const ProjectContext = createContext()

export function ProjectProvider({ children }) {

    // const [issues, setIssues] = useState([])
    // const [comments, setComments] = useState([])
    // useEffect(() => {
    //     getProject()
    //     getAllProjects()
    //     getUsers()
    // }, [])
    const [projects, setProjects] = useState([
        {
            "id": 122605,
            "name": "ashish",
            "url": "https://www.atlassian.com/software/jira",
            "description": "Plan, track, and manage your agile and software development projects in Jira. Customize your workflow, collaborate, and release great software.",
            "category": "software",
            "createdAt": "2023-04-12T04:20:10.621Z",
            "updatedAt": "2023-04-12T05:35:42.368Z",
            "issues": [1, 2, 3, 4, 5, 6, 7, 8, 9]
        }
    ])
    const [data, setData] = useState({
        "id": 122605,
        "name": "ashish",
        "url": "https://www.atlassian.com/software/jira",
        "description": "Plan, track, and manage your agile and software development projects in Jira. Customize your workflow, collaborate, and release great software.",
        "category": "software",
        "createdAt": "2023-04-12T04:20:10.621Z",
        "updatedAt": "2023-04-12T05:35:42.368Z",
        "issues": [
            {
                "id": 1,
                "title": "Try dragging issues to different columns to transition their status.",
                "type": "story",
                "status": "backlog",
                "priority": "3",
                "listPosition": 3,
                "createdAt": "2023-04-12T04:20:10.630Z",
                "updatedAt": "2023-04-12T04:20:10.630Z",
                "userIds": [],
                "comments": []
            },
            {
                "id": 2,
                "title": "Click on an issue to see what's behind it.",
                "type": "task",
                "status": "backlog",
                "priority": "2",
                "listPosition": 2,
                "createdAt": "2023-04-12T04:20:10.630Z",
                "updatedAt": "2023-04-12T04:20:10.630Z",
                "userIds": [
                    368551
                ],
                "comments": []
            },
            {
                "id": 3,
                "title": "You can use rich text with images in issue descriptions.",
                "type": "story",
                "status": "backlog",
                "priority": "1",
                "listPosition": 4,
                "createdAt": "2023-04-12T04:20:10.664Z",
                "updatedAt": "2023-04-12T04:20:10.664Z",
                "userIds": [
                    368552
                ],
                "comments": []
            },
            {
                "id": 4,
                "title": "Try leaving a comment on this issue.",
                "type": "task",
                "status": "done",
                "priority": "3",
                "listPosition": 7,
                "createdAt": "2023-04-12T04:20:10.669Z",
                "updatedAt": "2023-04-12T04:20:10.669Z",
                "userIds": [
                    368553
                ],
                "comments": []
            },
            {
                "id": 5,
                "title": "You can track how many hours were spent working on an issue, and how many hours remain.",
                "type": "task",
                "status": "inprogress",
                "priority": "1",
                "listPosition": 7,
                "createdAt": "2023-04-12T04:20:10.669Z",
                "updatedAt": "2023-04-12T04:20:10.669Z",
                "userIds": [],
                "comments": []
            },
            {
                "id": 6,
                "title": "Each issue has a single reporter but can have multiple assignees.",
                "type": "story",
                "status": "selected",
                "priority": "4",
                "listPosition": 6,
                "createdAt": "2023-04-12T04:20:10.685Z",
                "updatedAt": "2023-04-12T04:20:10.685Z",
                "userIds": [
                    368552,
                    368553
                ],
                "comments": []
            },
            {
                "id": 7,
                "title": "Each issue can be assigned priority from lowest to highest.",
                "type": "task",
                "status": "selected",
                "priority": "5",
                "listPosition": 5,
                "createdAt": "2023-04-12T04:20:10.686Z",
                "updatedAt": "2023-04-12T04:20:10.686Z",
                "userIds": [],
                "comments": []
            },
            {
                "id": 8,
                "title": "sjdabjsc",
                "type": "story",
                "status": "done",
                "priority": "3",
                "listPosition": 6,
                "createdAt": "2023-04-12T04:31:19.277Z",
                "updatedAt": "2023-04-12T04:31:34.068Z",
                "userIds": [],
                "comments": []
            },
            {
                "id": 9,
                "title": "This is an issue of type: Task.",
                "type": "task",
                "status": "backlog",
                "priority": "4",
                "listPosition": 1,
                "createdAt": "2023-04-12T04:20:10.630Z",
                "updatedAt": "2023-04-12T05:32:14.923Z",
                "userIds": [
                    368551
                ],
                "comments": []
            }
        ]
    })
    const [users, setUsers] = useState([
        {
            "id": 368551,
            "name": "Pickle Rick",
            "email": "rick@jira.guest",
            "avatarUrl": "https://i.ibb.co/7JM1P2r/picke-rick.jpg",
            "createdAt": "2023-04-12T04:20:10.607Z",
            "updatedAt": "2023-04-12T04:20:10.621Z",
            "issueIds": []
        },
        {
            "id": 368553,
            "name": "Baby Yoda",
            "email": "yoda@jira.guest",
            "avatarUrl": "https://i.ibb.co/6n0hLML/baby-yoda.jpg",
            "createdAt": "2023-04-12T04:20:10.615Z",
            "updatedAt": "2023-04-12T04:20:10.621Z",
            "issueIds": []
        },
        {
            "id": 368552,
            "name": "Lord Gaben",
            "email": "gaben@jira.guest",
            "avatarUrl": "https://i.ibb.co/6RJ5hq6/gaben.jpg",
            "createdAt": "2023-04-12T04:20:10.614Z",
            "updatedAt": "2023-04-12T04:20:10.621Z",
            "issueIds": []
        },
        {
            "id": 0,
            "name": "Ashish Badgujar",
            "email": "ashish@gmail.com",
            "avatarUrl": "https://i.ibb.co/6RJ5hq6/gaben.jpg",
            "createdAt": "2023-04-12T04:20:10.614Z",
            "updatedAt": "2023-04-12T04:20:10.621Z",
            "projectId": 122605
        }
    ])
    // async function getUsers() {
    //     let res = await dbGetUsers()
    //     setUsers(res)
    // }
    // async function getAllProjects() {
    //     let res = await dbGetProjects()
    //     setProjects(res)
    // }
    // async function getProject() {
    //     let id = localStorage.getItem('current-project')

    //     console.log("id=", id)
    //     if (id) {
    //         setData(res)
    //     }
    // }
    async function setProjectId(id) {
        localStorage.setItem('current-project', id.toString())


    }
    async function createIssue(variables) {
        let dateNow = new Date()
        let issue = {
            ...variables,
            listPosition: -1,
            comments: [],
            createdAt: dateNow.toISOString(),
            id: nanoid(10)
        }

        setData({
            ...data,
            issues: insertItemIntoArray(data.issues, issue, 0),
        })
    }

    function optimisticUpdate(issueId, { updatedFields }) {
        console.log(issueId, updatedFields)
        setData({
            ...data,
            issues: updateArrayItemById(data.issues, issueId, updatedFields),
        })
    }

    function fetchIssue(issueId) {
        let issue = data.issues.find(i => i.id == issueId)
        return issue
    }

    function createComment({ body, issueId, userId }) {
        let dateNow = new Date()

        let user = users.find(({ id }) => id == userId)
        let object = {
            body,
            userId,
            id: nanoid(10),
            createdAt: dateNow.toISOString(),
            updatedAt: dateNow.toISOString(),
            issueId,
            user: user
        }
        console.log("comment=", object)
        let issue = data.issues.find(({ id }) => id == issueId)
        let comments = issue.comments
        let updatedComments = insertItemIntoArray(comments, object, comments.length)
        optimisticUpdate(issueId, { updatedFields: { comments: updatedComments } })
    }

    function updateProject(values) {
        setData({
            ...data,
            ...values
        })
        return false
    }

    function deleteIssue(issueId) {
        let issues = data.issues.filter(i => i.id != issueId)
        setData({
            ...data,
            issues
        })

    }

    function updateComment(issueId, commentId, body) {
        let issue = data.issues.find(({ id }) => id == issueId)
        let updatedComments = updateArrayItemById(issue.comments, commentId, { body })
        optimisticUpdate(issueId, { updatedFields: { comments: updatedComments } })
    }
    function deleteComment(issueId, commentId) {
        let issue = data.issues.find(({ id }) => id == issueId)
        let updatedComments = issue.comments.filter(i => i.id != commentId)
        optimisticUpdate(issueId, { updatedFields: { comments: updatedComments } })
    }

    async function createProject(values) {
        let project = {
            ...values,
            issues: [],
            id: nanoid(10)
        }
        setProjects([...projects, project])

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
            setProjectId,
            projects,
            users
        }}>
            {children}
        </ProjectContext.Provider>
    )
}


export const useProject = () => useContext(ProjectContext);