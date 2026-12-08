import api from "@/services/api";
import { defineStore } from "pinia";
import { ref } from "vue";

export const useMessagesStore = defineStore('messages', ()=>{

    const messages = ref([])
    const loading = ref(false)
    const error = ref(null)

    const fetchMessages = async()=>{
        loading.value = true
        try{
            const res = await api.get('/messages')
            messages.value = res.data
        }catch(err){
            error.value = "Failed to load messages"
            console.log(err)
        }finally{
            loading.value = false
        }
    }

    const deleteMessages = async(id) =>{
        try{
            await api.delete(`/messages/${id}`)
            messages.value = messages.value.filter((m)=>m.id !== id)
        }catch(err){
            error.value = 'Unable to delete'
            console.log(err)
        }
    }

    return{
        messages,
        loading,
        error,
        fetchMessages,
        deleteMessages
    }
})