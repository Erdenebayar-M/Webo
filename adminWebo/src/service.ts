import { db } from './firebaseConfig'
import { setDoc, doc, Timestamp } from 'firebase/firestore'
import type { TextContent } from './types/TextContents'
import type { TemplateValues } from './types/TemplateValues'
import { ref } from 'vue'
import type { Ref } from 'vue'
import { storage } from '@/firebaseConfig'
import { ref as storageRef, uploadBytes, getDownloadURL } from 'firebase/storage'
import { useToast } from './components/ui/toast'

const uploading = ref(false)
const { toast } = useToast()

export const storeTextContent = async (content: TextContent, type: string) => {
  try {
    const contentRef = doc(db, 'textContents', type)
    await setDoc(contentRef, {
      ...content,
      type,
      updatedAt: new Date(),
    })
    toast({
      description: 'Text content successfully saved',
      class: 'bg-green-500 text-white',
    })
  } catch (e) {
    console.error('Error adding document: ', e)
  }
}

export const storeTemplateValues = async (content: TemplateValues) => {
  try {
    const contentRef = doc(db, 'templateValues', 'singleton')
    await setDoc(contentRef, {
      ...content,
      updatedAt: Timestamp.fromDate(new Date()),
    })
    toast({
      description: 'Template and colors successfully saved',
    })
  } catch (e) {
    console.error('Error updating the document: ', e)
  }
}

export const uploadToFirebase = async (file: File, downloadUrlRef: Ref<string>) => {
  try {
    uploading.value = true

    const fileRef = storageRef(storage, `uploads/${file.name}`)
    await uploadBytes(fileRef, file)

    const downloadUrl = await getDownloadURL(fileRef)
    downloadUrlRef.value = downloadUrl

    toast({
      description: 'Image uploaded successfully',
    })
  } catch (error) {
    console.error('Error uploading file:', error)
  } finally {
    uploading.value = false
  }
}
