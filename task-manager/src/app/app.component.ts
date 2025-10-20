import { Component, OnInit } from "@angular/core";
import { TaskService } from "./services/task.service";
import { Task } from "./models/task.model";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './app.component.html',

})

export class AppComponent implements OnInit{
    tasks: Task[] = [];
    newTaskTitle = "";


    constructor(private taskService: TaskService){}

    ngOnInit(): void{
        this.loadTasks();
    }

    loadTasks(){
        this.taskService.getTasks().subscribe(tasks => this.tasks = tasks);

    }

    addTask(){
        const newTask: Task = {title: this.newTaskTitle, isCompleted: false};
        this.taskService.addTask(newTask).subscribe(()=>{
            this.newTaskTitle = '';
            this.loadTasks();
        })
    }

    toggleTask(task: Task){
        task.isCompleted = !task.isCompleted;
        this.taskService.updateTask(task).subscribe();
    }

    deleteTask(id: number){
        this.taskService.deleteTask(id).subscribe(()=>{
            this.loadTasks();
        })
    }
}