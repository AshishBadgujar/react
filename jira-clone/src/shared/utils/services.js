import { db } from "./firebase";

import { collection, getDocs, getDoc, addDoc, updateDoc, deleteDoc, doc, query, where } from 'firebase/firestore'

const projectCollectionRef = collection(db, 'projects')
const userCollectionRef = collection(db, 'users')
const issueCollectionRef = collection(db, 'issues')
const commentCollectionRef = collection(db, 'comments')

class fireStore {
    createProject = async (values) => {
        try {
            let docRef = await addDoc(projectCollectionRef, values)
            return docRef.id
        } catch (error) {
            console.log(error)
            throw Error("something went wrong")
        }
    }
    updateProject = async (id, values) => {
        try {
            let docRef = doc(db, 'projects', id)
            await updateDoc(docRef, values)
        } catch (error) {
            console.log(error)
            throw Error("something went wrong")
        }
    }
    deleteProject = async (id) => {
        try {
            let docRef = doc(db, 'projects', id)
            await deleteDoc(docRef)
        } catch (error) {
            console.log(error)
            throw Error("something went wrong")
        }
    }
    getProjects = async () => {
        try {
            let querySnapshot = await getDocs(projectCollectionRef)
            return dataFromSnap(querySnapshot)
        } catch (error) {
            console.log(error)
            throw Error("something went wrong")
        }
    }
    getProject = async (id) => {
        try {
            let docRef = doc(db, 'projects', id)
            let querySnapshot = await getDoc(docRef)
            let data = querySnapshot.data() || {}
            data = { ...data, id }
            querySnapshot = await getDocs(query(issueCollectionRef, where('projectId', '==', id)))
            data.issues = dataFromSnap(querySnapshot)
            return data
        } catch (error) {
            console.log(error)
            throw Error("something went wrong")
        }

    }
    getUsers = async () => {
        try {
            let querySnapshot = await getDocs(userCollectionRef)
            return dataFromSnap(querySnapshot)
        } catch (error) {
            console.log(error)
            throw Error("something went wrong")
        }
    }

    createIssue = async (values) => {
        console.log("in backedn=", values)
        try {
            let docRef = await addDoc(issueCollectionRef, values)
            return docRef.id
        } catch (error) {
            console.log(error)
            throw Error("something went wrong")
        }
    }
    getIssue = async (id) => {
        try {
            let docRef = doc(db, 'issues', id)
            let querySnapshot = await getDoc(docRef)
            let data = querySnapshot.data() || {}
            data = { ...data, id }
            return data
        } catch (error) {
            console.log(error)
            throw Error("something went wrong")
        }

    }
    updateIssue = async (id, fields) => {
        try {
            let docRef = doc(db, 'issues', id)
            await updateDoc(docRef, fields)
        } catch (error) {
            console.log(error)
            throw Error("something went wrong")
        }
    }
    deleteIssue = async (id) => {
        try {
            let docRef = doc(db, 'issues', id)
            await deleteDoc(docRef)
        } catch (error) {
            console.log(error)
            throw Error("something went wrong")
        }
    }

}

//input: query snapshot
function dataFromSnap(querySnapshot) {
    const documents = [];
    querySnapshot.forEach((doc) => {
        documents.push({ id: doc.id, ...doc.data() });
    });
    return documents
}


//input: documentRefs
async function populateData(dataRefs) {
    let documents = []
    for (const dataRef of dataRefs) {
        const dataSnap = await getDoc(dataRef);
        if (dataSnap.exists()) {
            documents.push({ id: dataSnap.id, ...dataSnap.data() });
        }
    }
    return documents
}

export default new fireStore()
