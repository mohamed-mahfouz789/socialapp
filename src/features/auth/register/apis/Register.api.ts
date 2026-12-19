import axios from 'axios'
import type { registerDataType } from '../schema/Register.schema'

export async function signUp(formdata:registerDataType) {
    const {data} = await axios.post('https://route-posts.routemisr.com/users/signup',formdata)
    return data
}
