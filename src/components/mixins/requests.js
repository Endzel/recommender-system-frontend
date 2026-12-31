import axios from 'axios';

axios.defaults.xsrfCookieName = 'csrftoken'
axios.defaults.xsrfHeaderName = "X-CSRFTOKEN"

export default {
    data() {
        const { domain, token, csrftoken } = this.$store.state.api
        const headers = {
            'X-CSRFToken': csrftoken || "",
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        }
        // An invalid token can be rejected even on public endpoints, so send none when signed out
        if (token) {
            headers['Authorization'] = 'Token ' + token
        }
        return {
            requestHandler: axios.create({ baseURL: domain, headers })
        }
    },
    methods: {
        apiError(error, fallback) {
            return error.response?.data?.error || fallback
        },
        async apiGet(url) {
            return await this.requestHandler.get(url)
        },
        async apiDel(url) {
            return await this.requestHandler.delete(url)
        },
        async apiPatch(url, data) {
            return await this.requestHandler.patch(url, data)
        },
        async apiPost(url, data) {
            return await this.requestHandler.post(url, data)
        },
    }
}
