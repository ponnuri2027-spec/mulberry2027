import {test, expect, request} from '@playwright/test'

test ('DELETE Method - API', async ({request})=>
{
    let response = await request.delete('https://reqres.in/api/users/998', 
        {
            headers : {
                        "x-api-key": "reqres_bf53e993e01e4672b0586e411d36fbee"
                      }
        })

    expect(response.status()).toBe(204)
    console.log ('DELETE - Status code:', response.status())
    console.log ('User is deleted successfully:')
})