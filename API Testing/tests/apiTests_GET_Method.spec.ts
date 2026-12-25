import {test, expect, request} from '@playwright/test'

test ('GET Method - API', async ({request})=>
{
    let response = await request.get('https://reqres.in/api/users/1',{
        headers : {
            "x-api-key": "reqres_bf53e993e01e4672b0586e411d36fbee"
       }
    }) 
    console.log (await response.json())
    console.log ('GET - Response:', response.status())
    expect(response.status()).toBe(200)
    }
)