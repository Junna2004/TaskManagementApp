import './index.css'
import { useState } from 'react'
const Calendar = () => {
    
    
  
    return (
    <div className="calendar-dropdown">
      <div className="calendar-header">
        <div className="calendar-month">May, 2024</div>
      </div>
      <div className="calendar-grid">
        <span className="day-name">Mo</span><span className="day-name">Tu</span>
        <span className="day-name">Wed</span><span className="day-name">Thu</span>
        <span className="day-name">Fri</span><span className="day-name">Sat</span>
        <span className="day-name">Su</span>
        <span>1</span><span>2</span><span>3</span><span>4</span><span>5</span>
        <span>6</span><span>7</span><span>8</span><span>9</span><span>10</span>
        <span>11</span><span>12</span><span>13</span><span>14</span><span>15</span>
        <span>16</span><span>17</span><span>18</span><span>19</span><span>20</span>
        <span className="calendar-today">21</span>
        <span>22</span><span>23</span><span>24</span><span>25</span><span>26</span>
        <span>27</span><span>28</span><span>29</span><span>30</span><span>31</span>
      </div>
    </div>
  );
};
const TaskCard = ({ onClose }) => {
     const [isSubmitted,setIssubmitted]=useState(false);
     const [showCalendar,setShowcalendar]=useState(false);
     
    const onClickAssigned=()=>{
        setIssubmitted(true)

     };
     const onClickBack=()=>{
        setIssubmitted(false);
       
        onClose();
     }
     const onDeadline=()=>{
        setShowcalendar(!showCalendar)
     }
    return (
        <div className="taskcard-container ">
            <div className="task-card">
                {!isSubmitted ? (
                    <>
                
                <div className="task-header">
                    <h3>● ADD TASK</h3>
                    <button onClick={onClose} className="close-btn">+</button>
                </div>
                <div className="task-content">
                    <h4>TASK ...</h4><hr/>
                    <p>
                        Lorem ipsum dolor sit amet consectetur. Ut diam tellus nunc sed amet mauris molestie. Justo lacinia tristique sed ullamcorper ipsum diam eget. Integer at tempor adipiscing ac dui in bibendum tincidunt eget. Tempus proin amet adipiscing amet lectus scelerisque at malesuada arcu. Pellentesque aliquam aliquam in odio aenean sit risus imperdiet tristique. Diam tristique purus et interdum nec quis. Feugiat vitae diam egestas molestie non. Condimentum duis ut dui quis accumsan. Ipsum aliquam fames eget metus suspendisse urna nam accumsan.
                    </p>
                    
                    
                    <div className="task-footer">
                        <span onClick={onDeadline} class="assigned-deadline-container">Deadline </span>
                        <span onClick={onClickAssigned} class="assigned-deadline-container">Assigned to</span>
                       
                    </div>
                </div>
                {showCalendar && <Calendar />}
                </>
                ):(
                    
            
                <div >
                        <div >
                            <div >✅</div> 
                        </div>
                        <p >new task has been created successfully</p>
                        <button  onClick={onClickBack} class="back-button">
                            Back
                        </button>
                    </div>
                    
                )}
                
            </div>
             
        </div>
       
         
    );
};                           





const TaskManagementApp=()=>{
    const [isShow,setShow]=useState(false)
   const  onClickAddTask=event=>{
    event.preventDefault();
    setShow(true)
    }
    return(
        <div class="main-container">

            <div class="search-container">
                <div class="searchfilter">
                    <diV class="search-card"> 🔍︎ Search Project</diV>
                <div class="filter">Filter </div>
                </div>
                
            </div>
           {isShow && <TaskCard onClose={() => isShow(false)} />}
           <div class="cards-container">
            <div class="cards">
            <div><img src="" alt=""/></div>
            
            <p>Expired Tasks</p>
            <h4>5</h4>
            </div>

            <div class="cards">
                <div><img src=""/></div>
                <p>All Active Tasks</p>
                <h4>7</h4>
            </div>
             <div class="cards">
                <div><img src=""/></div>
                <p>completed Tasks</p>
                <h4>2/7</h4>
            </div>
            <div class="button-container"><button class="button" onClick={onClickAddTask}>+ Add Task</button></div>
            </div> 
            

            <div class="todo-container">
                <div class="ul-element"><ul><li><h5>To Do 3</h5></li></ul> </div>
                <hr/>
                <div class="card-container">
                    <div class="para-container">
                        <p class="para">Low</p>
                        <p >...</p>
                    </div>
                    
                    <h3>Brainstorming</h3>
                    <p>Brainstorming brings team membres's diverse experience into play.</p>
                    <p>Deadline:12/5/24</p>

                </div>
                <div class="card-container">
                    <div class="para-container">
                        <p class="high-para">High</p>
                        <p >...</p>
                    </div>
                    
                    <h3>Research</h3>
                    <p>User research helps  you to create an optimal product for users.</p>
                    <p>Deadline: 12/5/24</p>

                </div>
                <div class="card-container">
                    <div class="para-container">
                        <p class="high-para">High</p>
                        <p >...</p>
                    </div>
                    
                    <h3>Wireframes</h3>
                    <p>Low fidelity wireframes include the most basic content and visuals.</p>
                    <p>Deadline: 12/5/24</p>

                </div>
                </div>

            <div class="inprogress-container">
                  <div class="ul-element"><ul><li><h5>InProgress 3</h5></li></ul> </div>
                  <hr/>
                    <div class="card1-container">
                        <div class="para1-container">
                           <p class="para">Low</p>
                           <p>...</p>
                        </div>
                          <div>
                            <h5>Onboarding Illustrations</h5>
                            <p>Deadline:12/5/24</p>
                          </div>
                    
                </div>
                <div class="card1-container">
                        <div class="para1-container">
                           <p class="para">Low</p>
                           <p>...</p>
                        </div>
                           <div>
                              <h5>Moodboard</h5>
                               <p>Deadline:12/5/24</p>
                           </div>
            </div>
            </div>
                    <div class="done-container">
                         <div class="ul-element"><ul><li><h5>Done 2</h5></li></ul> </div>
                         <hr/>
                        
                          <div class="card1-container">
                            <div class="para1-container">
                                <p class="completed-container">completed</p>
                                <p>...</p>
                            </div>
                            <h5>Mobile App Design</h5>
                            <p>Deadline: 12/5/24</p>


                          </div>
                          <div class="card1-container">
                            <div class="para1-container">
                                <p class="completed-container">completed</p>
                                <p>...</p>
                            </div>
                            <h5>Design System</h5>
                            <p>It just needs adapt the UI from what you did before.</p>
                            <p>Deadline: 12/5/24</p>


                          </div>

                    </div>

            
                

            
        </div>
       
        
        
    )
   

}
export default TaskManagementApp 






