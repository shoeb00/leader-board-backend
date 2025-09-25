# Server

Node.js based API server built using Express.js
A video watch application. Watch videos and earn stars.

### Install dependencies

```
npm install
```

### Start Server

```
npm start
```

### APIs

1. Get the details of a video by id, the API returns a json object that contains
```
{
    id: <id>,
    title: "",
    description: "",
    url: ""
}
```

2. Submit API called on completion of a video. It should track the video watched for specific user and do all the star calculations (20 stars per video watch). Pass the user email as identifier in the request header
``
x-user-email: "noreply@rocked.us"
``

3. Get leaderboard API. It gives the list of all users with there ranks based on the stars collected by watching videos. Support pagination, filter based on name/gender/department.

### Guidelines

1. Use of SQL Database is preferred
2. Use of ORM tools/packages is a plus
3. Do not use any AI tool or plugin for code suggestions
4. Make sure to have proper error handling for APIs and field validations
5. Modular well organized code.
6. Feel free to work on a design that is flexible for future extensions, if you are making any assumptions let us know while reviewing.