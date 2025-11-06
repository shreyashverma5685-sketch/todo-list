 const Todoarray = [{ name : 'hdsbchubd',dueDate: '2222-22-2'}, {name :'fdsefd' , dueDate : '2222-22-2'}] ;

            displayTodo();

            function displayTodo(){

            let TodoarrayHTML='';

            for(let i = 0 ; i< Todoarray.length; i++){
                const todoObject = Todoarray[i];
                // const name = todoObject.name;
                // const dueDate = todoObject.dueDate;
                const {name , dueDate} = todoObject;


                const html =`
                <p>
                    ${name} ${dueDate}
                    <button onclick="
                     Todoarray.splice(${i}, 1);
                     displayTodo();
                    ">Delete</button>
                </p>`;
                TodoarrayHTML +=html;
            }
            // console.log(TodoarrayHTML);
            document.querySelector('.js-todo-array')
             .innerHTML = TodoarrayHTML;
        }
            // console.log(Todoarray); 
            function addTodo(){
                const inputElement = document.querySelector('.js-name-input');
                const name= inputElement.value;

                const dateInputElement = document.querySelector('.js-due-date-input');
                const dueDate = dateInputElement.value;
                
                Todoarray.push({
                    // name:name,
                    // dueDate : dueDate,
                    name,
                    dueDate
                });
                // console.log(Todoarray);

                inputElement.value="";


                displayTodo();
            }