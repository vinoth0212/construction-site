import { defineStore } from "pinia";
import { ref } from "vue";

export const useAuthStore = defineStore('auth', ()=>{
    const isLoggedIn = ref(localStorage.getItem('isAdmin') === 'true')

    const login = (username, password)=>{
        if(username === 'admin' && password === 'admin123'){
            isLoggedIn.value = true
            localStorage.setItem('isAdmin', 'true')
            return true
        }
        return false
    }

    const logout = ()=>{
        isLoggedIn.value = false
        localStorage.removeItem('isAdmin')
    }

    return{
        isLoggedIn,
        login,
        logout
    }
})