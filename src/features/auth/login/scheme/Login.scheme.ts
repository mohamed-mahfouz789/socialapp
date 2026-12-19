import * as z from 'zod'

// schema object register
 export  const loginschema = z.object({
        email :z.string().nonempty("this field is required").email(),
        password :z.string().nonempty("this field is required").regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,"Password must be at least 8 characters and include an uppercase letter, a lowercase letter, a number, and a special character (@$!%*?&)."),
      })

 export type loginDataType= z.infer<typeof loginschema>    