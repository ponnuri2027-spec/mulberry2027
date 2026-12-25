import {test, expect, request} from '@playwright/test'

test ('PUT Method - API', async ({request})=>
{
    const updateUser = {name: "PlayWright", job: "PlayWright - Automation Tester"}
    let response = await request.put('https://reqres.in/api/users/1', 
        {
            data:updateUser,
            headers : {
                        "x-api-key": "reqres_bf53e993e01e4672b0586e411d36fbee"
                      }
        })

    expect(response.status()).toBe(200)
    let responseJson = await response.json()
    console.log ('PUT - Response:', responseJson)
    console.log ('status code:', response.status())
    expect(responseJson.name).toBe(updateUser.name)
    expect(responseJson.job).toBe(updateUser.job)

})