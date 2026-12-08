import api from "@/services/api";
import { defineStore } from "pinia";
import { ref } from "vue";

export const useProjectsStore = defineStore('projects', ()=>{

    const projects = ref([])
    const loading = ref(false)
    const error = ref(null)
    const project = ref(null)

    const fetchProjects = async()=>{
        loading.value = true
        error.value = null
        try{
            const res = await api.get('/projects')
            projects.value = res.data
        }catch(err){
            error.value = "Failed to load services"
            console.log(err)
        }finally{
            loading.value = false
        }
    }

    const fetchProjectbyID = async(id)=>{
        loading.value = true
        error.value = null
        project.value =null
        try{
            const res = await api.get(`/projects/${id}`)
            project.value = res.data
        }catch(err){
            error.value = "Project not found"
            console.log(err)
        }finally{
            loading.value = false
        }
    }

    return{
        projects,
        loading,
        error,
        fetchProjects,
        project,
        fetchProjectbyID
    }
})