import axios from 'axios'
import type { loginDataType } from '../scheme/Login.scheme'

export async function signIn(formdata:loginDataType) {
    const {data} = await axios.post('https://route-posts.routemisr.com/users/signin',formdata)
    return data
}
