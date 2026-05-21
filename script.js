// STUDENT BUTTON CLICK

let studentLink = document.querySelectorAll("nav a")[2];

studentLink.addEventListener("click", function(event){

    event.preventDefault();

    let newWindow = window.open("", "_blank");

    newWindow.document.write(`

        <html>

        <head>

            <title>Students Page</title>

            <style>

                body{
                    font-family:Arial;
                    background:#f4f4f4;
                    text-align:center;
                    padding:50px;
                }

                h1{
                    color:darkblue;
                }

                table{
                    margin:auto;
                    border-collapse:collapse;
                    width:70%;
                    background:white;
                }

                th,td{
                    border:1px solid black;
                    padding:15px;
                }

                th{
                    background:darkblue;
                    color:white;
                }

            </style>

        </head>

        <body>

            <h1>Student Management Page</h1>

            <br>

            <table>

                <tr>
                    <th>Name</th>
                    <th>Class</th>
                    <th>Roll No</th>
                </tr>

                <tr>
                    <td>Rahul</td>
                    <td>10</td>
                    <td>21</td>
                </tr>

                <tr>
                    <td>Aman</td>
                    <td>9</td>
                    <td>18</td>
                </tr>

                <tr>
                    <td>Priya</td>
                    <td>8</td>
                    <td>11</td>
                </tr>

            </table>

        </body>

        </html>

    `);

});