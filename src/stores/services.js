import api from "@/services/api";
import { defineStore } from "pinia";
import { ref } from "vue";

export const useServicesStore = defineStore('services', ()=>{

    const services = ref([])
    const loading = ref(false)
    const error = ref(null)

    const fetchServices = async()=>{
        loading.value = true
        try{
            const res = await api.get('/services')
            services.value = res.data
        }catch(err){
            error.value = "Failed to load services"
            console.log(err)
        }finally{
            loading.value = false
        }
    }

    return{
        services,
        loading,
        error,
        fetchServices
    }
})