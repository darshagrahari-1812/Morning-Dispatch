import { Client, Storage} from 'appwrite';

export const appwriteConfig={
    url:import.meta.env.VITE_APPWRITE_URL,
    projectId:import.meta.env.VITE_APPWRITE_PROJECT_ID,
    storageId:import.meta.env.VITE_APPWRITE_STORAGE_ID,
    

}

export const client = new Client()

client.setEndpoint(appwriteConfig.url)
client.setProject(appwriteConfig.projectId)

export const storage = new Storage (client)

