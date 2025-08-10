import { db } from './firebaseConfig'
import { doc, getDoc } from 'firebase/firestore'

export const getTextContent = async (type: string) => {
  try {
    const contentRef = doc(db, 'textContents', type) // Reference to the document by type
    const contentSnap = await getDoc(contentRef) // Fetch the document

    if (contentSnap.exists()) {
      console.log('Retrieved Content:', contentSnap.data())
      return contentSnap.data() // Return the document data
    } else {
      console.log('No such document!')
      return null // Document does not exist
    }
  } catch (e) {
    console.error('Error retrieving document:', e)
    throw e // Propagate the error for further handling
  }
}

export const getTemplateValues = async () => {
  try {
    const contentRef = doc(db, 'templateValues', 'singleton') // Reference to the document by type
    const contentSnap = await getDoc(contentRef) // Fetch the document

    if (contentSnap.exists()) {
      console.log('Retrieved Content:', contentSnap.data())
      return contentSnap.data() // Return the document data
    } else {
      console.log('No such document!')
      return null // Document does not exist
    }
  } catch (e) {
    console.error('Error retrieving document:', e)
    throw e // Propagate the error for further handling
  }
}
