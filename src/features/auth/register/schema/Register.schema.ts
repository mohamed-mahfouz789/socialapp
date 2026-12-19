import * as z from 'zod'

// schema object register
 export  const registerschema = z.object({
        name :z.string().nonempty("this field is required").min(3).max(10),
        email :z.string().nonempty("this field is required").email(),
        password :z.string().nonempty("this field is required").regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,"Password must be at least 8 characters and include an uppercase letter, a lowercase letter, a number, and a special character (@$!%*?&)."),
        rePassword :z.string().nonempty("this field is required"),
        dateOfBirth :z.string().nonempty("this field is required").refine((x)=>{
          const myyear = new Date(x).getFullYear();
          const thisyear = new Date().getFullYear();
          return  thisyear - myyear > 10;
        },{error:'age must be > 10 years'}),
        gender : z.enum(['male','female']),
      }).refine((data)=>data.password === data.rePassword,{error:'rePassword dont match password',path:['rePassword']})

 export type registerDataType= z.infer<typeof registerschema>    