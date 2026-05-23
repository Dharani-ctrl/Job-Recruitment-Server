const questionBank = {
    html: [
        {
            questionText: "Which HTML5 element is used to display self-contained content, like illustrations, diagrams, or photos?",
            options: ["<aside>", "<section>", "<figure>", "<details>"],
            correctIndex: 2
        },
        {
            questionText: "What is the correct HTML element for playing audio files?",
            options: ["<sound>", "<audio>", "<music>", "<play>"],
            correctIndex: 1
        },
        {
            questionText: "Which attribute is used in HTML to specify an alternate text for an image?",
            options: ["title", "src", "alt", "longdesc"],
            correctIndex: 2
        },
        {
            questionText: "In HTML5, which attribute specifies that an input field must be filled out before submitting the form?",
            options: ["validate", "required", "placeholder", "mandatory"],
            correctIndex: 1
        },
        {
            questionText: "Which HTML tag is used to define a multi-line input control (text area)?",
            options: ["<input type='textarea'>", "<textarea>", "<textbox>", "<input type='multiline'>"],
            correctIndex: 1
        }
    ],
    css: [
        {
            questionText: "Which CSS property is used to control the layout by aligning items along a single axis (row or column)?",
            options: ["grid-template", "align-content", "display: flex", "box-sizing"],
            correctIndex: 2
        },
        {
            questionText: "How do you select an element with id 'demo' in CSS?",
            options: [".demo", "#demo", "demo", "*demo"],
            correctIndex: 1
        },
        {
            questionText: "Which CSS property controls the text size?",
            options: ["font-style", "text-style", "font-size", "text-size"],
            correctIndex: 2
        },
        {
            questionText: "What is the default value of the position property in CSS?",
            options: ["relative", "fixed", "absolute", "static"],
            correctIndex: 3
        },
        {
            questionText: "How do you make the text bold in CSS?",
            options: ["font-weight: bold", "style: bold", "font: bold", "text-decoration: bold"],
            correctIndex: 0
        }
    ],
    js: [
        {
            questionText: "Which of the following is NOT a JavaScript primitive data type?",
            options: ["String", "Number", "Array", "Boolean"],
            correctIndex: 2
        },
        {
            questionText: "What is the correct syntax for referring to an external script called 'xxx.js'?",
            options: ["<script href='xxx.js'>", "<script name='xxx.js'>", "<script src='xxx.js'>", "<script file='xxx.js'>"],
            correctIndex: 2
        },
        {
            questionText: "How do you write 'Hello World' in an alert box in JavaScript?",
            options: ["alertBox('Hello World');", "msg('Hello World');", "alert('Hello World');", "msgBox('Hello World');"],
            correctIndex: 2
        },
        {
            questionText: "Which keyword is used to declare a variable that cannot be reassigned in ES6?",
            options: ["let", "var", "const", "immutable"],
            correctIndex: 2
        },
        {
            questionText: "What will `console.log(typeof null)` output in standard JavaScript?",
            options: ["'null'", "'undefined'", "'object'", "'string'"],
            correctIndex: 2
        }
    ],
    react: [
        {
            questionText: "In React, which hook is used to perform side effects in functional components?",
            options: ["useState", "useEffect", "useContext", "useReducer"],
            correctIndex: 1
        },
        {
            questionText: "What is the correct way to pass data from a parent component to a child component in React?",
            options: ["Using state", "Using props", "Using context directly", "Using ref"],
            correctIndex: 1
        },
        {
            questionText: "What does JSX stand for?",
            options: ["JavaScript XML", "Java Syntax Extension", "JavaScript Extension", "JSON XML"],
            correctIndex: 0
        },
        {
            questionText: "Which React Hook returns a memoized value to avoid recalculating on every render?",
            options: ["useCallback", "useMemo", "useRef", "useEffect"],
            correctIndex: 1
        },
        {
            questionText: "What is the default port used by create-react-app dev server?",
            options: ["3000", "5000", "8080", "5173"],
            correctIndex: 0
        }
    ],
    node: [
        {
            questionText: "Which Core module in Node.js is used to handle file operations?",
            options: ["path", "http", "fs", "os"],
            correctIndex: 2
        },
        {
            questionText: "How do you import a module 'express' using CommonJS syntax in Node.js?",
            options: ["import express from 'express';", "const express = require('express');", "const express = import('express');", "require express from 'express';"],
            correctIndex: 1
        },
        {
            questionText: "What is the role of package.json in a Node.js project?",
            options: ["To store database credentials", "To define application dependencies and metadata", "To compile CSS styles", "To write backend business logic"],
            correctIndex: 1
        },
        {
            questionText: "Which of the following describes the Node.js event-driven architecture?",
            options: ["Single-threaded, synchronous", "Multi-threaded, blocking", "Single-threaded, non-blocking asynchronous", "Multi-threaded, asynchronous"],
            correctIndex: 2
        },
        {
            questionText: "What does npm stand for in the Node.js ecosystem?",
            options: ["Node Parameter Manager", "Node Package Manager", "New Project Manager", "Network Protocol Method"],
            correctIndex: 1
        }
    ],
    express: [
        {
            questionText: "How do you define a basic GET route handler for '/home' in Express.js?",
            options: ["app.get('/home', (req, res) => {})", "app.route('/home', 'GET')", "app.post('/home', handler)", "app.use('/home', 'get')"],
            correctIndex: 0
        },
        {
            questionText: "What is the purpose of middleware in Express.js?",
            options: ["To connect directly to MongoDB", "To process request/response objects before reaching route handlers", "To write frontend templates", "To bundle JavaScript code"],
            correctIndex: 1
        },
        {
            questionText: "Which built-in middleware in Express is used to parse incoming requests with JSON payloads?",
            options: ["express.urlencoded()", "express.static()", "express.json()", "express.parser()"],
            correctIndex: 2
        },
        {
            questionText: "How do you specify a route parameter named 'userId' in Express?",
            options: ["/users/{userId}", "/users/:userId", "/users/userId", "/users/?userId"],
            correctIndex: 1
        },
        {
            questionText: "Which method is used in Express to send a JSON response back to the client?",
            options: ["res.write()", "res.send()", "res.json()", "res.end()"],
            correctIndex: 2
        }
    ],
    mongodb: [
        {
            questionText: "In MongoDB, what is the equivalent concept to a 'table' in relational databases?",
            options: ["Database", "Collection", "Document", "Field"],
            correctIndex: 1
        },
        {
            questionText: "Which format is natively used to store data documents inside MongoDB?",
            options: ["XML", "JSON", "BSON (Binary JSON)", "YAML"],
            correctIndex: 2
        },
        {
            questionText: "What is the default primary key field automatically generated by MongoDB for every document?",
            options: ["_id", "id", "uuid", "key"],
            correctIndex: 0
        },
        {
            questionText: "Which MongoDB operator is used to check if a value is greater than a specific number?",
            options: ["$gt", "$gte", "$lt", "$eq"],
            correctIndex: 0
        },
        {
            questionText: "What Mongoose function is used to load related documents from other collections by their IDs?",
            options: ["join()", "merge()", "populate()", "aggregate()"],
            correctIndex: 2
        }
    ],
    cpp: [
        {
            questionText: "Which operator is used in C++ to access a member of a class/struct using a pointer?",
            options: [".", "->", "::", "*"],
            correctIndex: 1
        },
        {
            questionText: "Which keyword in C++ is used to allocate memory dynamically on the heap?",
            options: ["malloc", "alloc", "new", "create"],
            correctIndex: 2
        },
        {
            questionText: "What is a virtual function in C++ primarily used for?",
            options: ["Speeding up execution", "Achieving runtime polymorphism", "Preventing class inheritance", "Allocating static array memory"],
            correctIndex: 1
        },
        {
            questionText: "Which C++ standard library stream is used for printing text to the console?",
            options: ["cin", "cerr", "cout", "clog"],
            correctIndex: 2
        },
        {
            questionText: "What does OOP stand for in modern C++ software design?",
            options: ["Object Oriented Programming", "Optimal Output Performance", "Operation Oriented Process", "Ordered Object Parameter"],
            correctIndex: 0
        }
    ],
    csharp: [
        {
            questionText: "In C#, which keyword is used to prevent a class from being inherited by other classes?",
            options: ["static", "sealed", "readonly", "private"],
            correctIndex: 1
        },
        {
            questionText: "What is the base class from which all other types directly or indirectly derive in C#?",
            options: ["System.Object", "System.Type", "System.Base", "System.ValueType"],
            correctIndex: 0
        },
        {
            questionText: "Which C# collection represents a first-in, first-out (FIFO) collection of objects?",
            options: ["Stack", "List", "Queue", "Dictionary"],
            correctIndex: 2
        },
        {
            questionText: "In C#, what is the purpose of the 'using' statement/block?",
            options: ["To write loops", "To declare local constants", "To ensure automatic resource disposal for IDisposable objects", "To import other applications"],
            correctIndex: 2
        },
        {
            questionText: "Which operator in C# is used to check if an object is compatible with a given type?",
            options: ["as", "is", "typeof", "sizeof"],
            correctIndex: 1
        }
    ],
    sql: [
        {
            questionText: "Which SQL clause is used to filter records in a group-by aggregation query?",
            options: ["WHERE", "HAVING", "ORDER BY", "LIMIT"],
            correctIndex: 1
        },
        {
            questionText: "What is the primary key constraint in relational database tables?",
            options: ["Allows duplicate values", "Uniquely identifies each record, and cannot be NULL", "Allows multiple null values", "Connects two tables together"],
            correctIndex: 1
        },
        {
            questionText: "Which type of JOIN returns all records when there is a match in either left or right table?",
            options: ["INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "FULL OUTER JOIN"],
            correctIndex: 3
        },
        {
            questionText: "What is the default sorting order of the ORDER BY clause in SQL?",
            options: ["Descending (DESC)", "Ascending (ASC)", "Random", "Numerical only"],
            correctIndex: 1
        },
        {
            questionText: "Which SQL command is used to delete a table and all its data permanently from the database?",
            options: ["DELETE TABLE", "TRUNCATE TABLE", "DROP TABLE", "REMOVE TABLE"],
            correctIndex: 2
        }
    ],
    aptitude: [
        {
            questionText: "If 5 machines take 5 minutes to make 5 widgets, how long would it take 100 machines to make 100 widgets?",
            options: ["100 minutes", "20 minutes", "5 minutes", "1 minute"],
            correctIndex: 2
        },
        {
            questionText: "A father is 4 times as old as his son. In 20 years, he will be twice as old as his son. How old is the father now?",
            options: ["40 years", "32 years", "48 years", "36 years"],
            correctIndex: 0
        },
        {
            questionText: "Complete the number series: 2, 6, 12, 20, 30, ?",
            options: ["40", "42", "44", "46"],
            correctIndex: 1
        },
        {
            questionText: "In a class of 60 students, 40% are girls. How many boys are there in the class?",
            options: ["24 boys", "36 boys", "30 boys", "40 boys"],
            correctIndex: 1
        },
        {
            questionText: "A train running at the speed of 60 km/hr crosses a pole in 9 seconds. What is the length of the train in meters?",
            options: ["120 meters", "180 meters", "150 meters", "324 meters"],
            correctIndex: 2
        }
    ]
};

// Map alternate name versions
questionBank['javascript'] = questionBank.js;
questionBank['html5'] = questionBank.html;
questionBank['css3'] = questionBank.css;
questionBank['node.js'] = questionBank.node;
questionBank['express.js'] = questionBank.express;
questionBank['c++'] = questionBank.cpp;
questionBank['c#'] = questionBank.csharp;

const quantitativeAptitude = [
    { questionText: "A vendor bought toffees at 6 for a rupee. How many for a rupee must he sell to gain 20%?", options: ["3 toffees", "4 toffees", "5 toffees", "6 toffees"], correctIndex: 2 },
    { questionText: "If 5 men or 9 women can do a piece of work in 19 days, then in how many days will 3 men and 6 women do the same work?", options: ["12 days", "15 days", "10 days", "18 days"], correctIndex: 2 },
    { questionText: "A train 125 m long passes a man, running at 5 km/hr in the same direction, in 10 seconds. Find the speed of the train.", options: ["45 km/hr", "50 km/hr", "55 km/hr", "60 km/hr"], correctIndex: 1 },
    { questionText: "Find the simple interest on Rs. 7200 at 8% per annum for 10 months.", options: ["Rs. 480", "Rs. 500", "Rs. 450", "Rs. 520"], correctIndex: 0 },
    { questionText: "A person crosses a 600 m long street in 5 minutes. What is his speed in km per hour?", options: ["3.6 km/h", "7.2 km/h", "8.4 km/h", "10 km/h"], correctIndex: 1 }
];

const logicalReasoning = [
    { questionText: "Look at this series: 36, 34, 30, 28, 24, ... What number should come next?", options: ["20", "22", "23", "26"], correctIndex: 1 },
    { questionText: "Pointing to a photograph, Vipul said, 'She is the daughter of my grandfather's only son.' How is Vipul related to the girl?", options: ["Brother", "Uncle", "Cousin", "Father"], correctIndex: 0 },
    { questionText: "In a certain code, COMPUTER is written as OCPMTURE. How is OHMSLAW written in that code?", options: ["HOMSLWA", "HOSMLWA", "HOMSWAL", "HOMSLAW"], correctIndex: 0 },
    { questionText: "If Sunday is the first day of the month, what day will it be on the 25th day of that month?", options: ["Tuesday", "Wednesday", "Thursday", "Monday"], correctIndex: 1 },
    { questionText: "Complete the letter series: SCD, TEF, UGH, ____, WKL", options: ["VIJ", "VIK", "UJI", "IJT"], correctIndex: 0 }
];

const verbalAbility = [
    { questionText: "Choose the correct synonym of 'CANDID':", options: ["Vague", "Frank", "Devious", "Arrogant"], correctIndex: 1 },
    { questionText: "Choose the correct spelling:", options: ["Accomodate", "Accommodate", "Acomodate", "Accomoddat"], correctIndex: 1 },
    { questionText: "Find the antonym of the word 'AMBIGUOUS':", options: ["Clear", "Obscure", "Vague", "Doubtful"], correctIndex: 0 },
    { questionText: "Complete the sentence: 'The committee members were ______ in their decision to approve the budget.'", options: ["divided", "unanimous", "discordant", "hesitant"], correctIndex: 1 },
    { questionText: "Fill in the blank: 'Despite the heavy rain, the event went ______ as planned.'", options: ["off", "ahead", "through", "over"], correctIndex: 1 }
];

exports.generateQuestionsForSkills = (skills) => {
    // Generate purely aptitude questions (Quantitative, Logical, and Verbal)
    const shuffledQuant = [...quantitativeAptitude].sort(() => 0.5 - Math.random());
    const shuffledLogical = [...logicalReasoning].sort(() => 0.5 - Math.random());
    const shuffledVerbal = [...verbalAbility].sort(() => 0.5 - Math.random());

    // Mix 4 Quant, 3 Logical, 3 Verbal to get exactly 10 questions
    const selected = [
        ...shuffledQuant.slice(0, 4),
        ...shuffledLogical.slice(0, 3),
        ...shuffledVerbal.slice(0, 3)
    ];

    // Guarantee exactly 10 questions
    return selected.slice(0, 10);
};
