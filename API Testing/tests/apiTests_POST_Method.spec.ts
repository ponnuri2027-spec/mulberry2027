import {test, expect, request} from '@playwright/test'

test ('POST Method - API', async ({request})=>
{
    const newUser = {name: "UAT1", job: "Manual Testing 1"}
    let response = await request.post('https://reqres.in/api/users', 
        {
            data:newUser,
            headers : {
                        "x-api-key": "reqres_bf53e993e01e4672b0586e411d36fbee"
                      }
        })

    expect(response.status()).toBe(201)
    let responseJson = await response.json()
    console.log ('POST - Response:', responseJson)
    console.log ('POST - Status Code ', response.status())

    expect(responseJson.name).toBe(newUser.name)
    expect(responseJson.job).toBe(newUser.job)

})