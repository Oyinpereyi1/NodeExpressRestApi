**NODE.JS AND EXPRESS SETUP INSTRUCTIONS**

1.  Download the latest version of node.js from nodjs.org (check by
    running node --v on your command window or terminal).

2.  Create a new folder in any location e.g. "EXPRESS_APP_API" or
    "NODE_EXPRESS_API" or on your desktop (name it whatever you like).
    Right-click on the newly created folder and click "OPEN WITH CODE"
    to open the folder in Visual Studio Code (You can use any other
    editor of your choice).

3.  To initialize our backend application, open a new terminal on your
    Visual studio and run this command:

**npm init --y**

> Then click enter. This will create an empty Package.json with barely
> files in it like the sample below:
>
> Add the following dependencies as follows:
>
> **"start": "nodemon index.js"** -- to run the server authomatically.
>
> Use **"npm install uuid"** to the install uuid for specific user
> identification.
>
> Use **"npm install nodemon"** to install nodemon

{

  \"name\": \"express_app_api\",

  \"version\": \"1.0.0\",

  \"main\": \"index.js\",

  \"type\": \"module\",

  \"scripts\": {

    \"start\": \"nodemon index.js\"

  },

  \"keywords\": \[\],

  \"author\": \"\",

  \"license\": \"ISC\",

  \"description\": \"\",

  \"dependencies\": {

    \"express\": \"\^5.1.0\",

    \"uuid\": \"\^11.1.0\"

  },

  \"devDependencies\": {

    \"nodemon\": \"\^3.1.10\"

  }

}

4.  Start by creating a new index.js file (which will be the starting
    point of your server).

5.  Next, install express using:

**npm install --save express**

6.  Now include the following import line of code on your index.js file:

**Import express from 'express';**

7.  Go to the package.json and add the following:

**"type": "module"**

The above line of code will allow us to use the input and newer import
statements.

**EXAMPLE OF A POSTMAN REQUEST AND EXPECTED RESPONSE**

The POST request and response image is:

![Screenshot (342).png](./image1.png){width="6.5in"
height="3.285416666666667in"}

The GET request and response image for all items is:

![GET ALL USERS.png](./image2.png){width="6.498862642169729in"
height="3.96875in"}

The PUT request and response image is:

![PUT.png](./image3.png){width="6.5in"
height="3.1083333333333334in"}

The GET request and response image by UNIQUE ID is:

![GET by UID.png](./image4.png){width="6.5in"
height="3.6493055555555554in"}

The DELETE request and response image is:

![DELETE.png](./image5.png){width="6.5in"
height="3.088888888888889in"}
