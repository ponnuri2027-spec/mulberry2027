import {test, expect, request} from '@playwright/test'

test ('End To End - API Testing', async ({request})=>
{
     // 1. Sending GET Request
    let response = await request.get('https://reqres.in/api/users?page=1', {
        headers :    {
                        "x-api-key": "reqres_bf53e993e01e4672b0586e411d36fbee"
                      }
        }) 
    expect(response.status()).toBe(200)
    //console.log (await response.json())
    console.log ('GET - Response:', response.status())
    
    // 2. Sending POST Request
    const newUser = {name: "UAT1", job: "Manual Testing 1"}
    response = await request.post('https://reqres.in/api/users', 
        {
            data:newUser,
            headers : {
                        "x-api-key": "reqres_bf53e993e01e4672b0586e411d36fbee"
                      }
        })
    expect(response.status()).toBe(201)
    let responseJson = await response.json()
    //console.log ('POST - Response:', responseJson)
    console.log ('POST - Status Code ', response.status())
    let userID = responseJson.ID
    expect(responseJson.name).toBe(newUser.name)
    expect(responseJson.job).toBe(newUser.job)
   
    // 3. Sending PUT Request
    const updateUser = {name: "PlayWrightUpdate", job: "PlayWright - Update Automation Tester"}
    response = await request.put(`https://reqres.in/api/users/${userID}`), 
        {
            data:updateUser,
            headers : {
                        "x-api-key": "reqres_bf53e993e01e4672b0586e411d36fbee"
                      }
        }

    expect(response.status()).toBe(200)
    responseJson = await response.json()
    //console.log ('PUT - Response:', responseJson)
    console.log ('PUT - status code:', response.status())
    
    //4. Sending DELETE Request
    response = await request.delete(`https://reqres.in/api/users/${userID}`, 
        {
            headers : {
                        "x-api-key": "reqres_bf53e993e01e4672b0586e411d36fbee"
                      }
        })

    expect(response.status()).toBe(204)
    console.log ('DELETE - Status Code:', response.status())
   
    //5. Verifying ID
    response = await request.get(`https://reqres.in/api/users?page=${userID}`, {
        headers : {
            "x-api-key": "reqres_bf53e993e01e4672b0586e411d36fbee"
       }
    }) 
    //console.log (await response.json())
    responseJson = await response.json()
    console.log ('Inquiry - Response:', response.status())
    expect(response.status()).toBe(200)
})