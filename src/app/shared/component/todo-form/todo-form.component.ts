import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ITodo } from '../../model/todo';
import { TodoService } from '../../services/todo.service';
import { SnackbarService } from '../../services/snackbar.service';
import { tick } from '@angular/core/testing';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit {
  edittodos !: ITodo
  isInEditMode: boolean = false
  @ViewChild('TodoForm') TodoForm !: NgForm
  constructor(private todoservice: TodoService,
    private snackbar: SnackbarService
  ) { }

  ngOnInit(): void {
    this.patcheditvalue()
  }
  onontodosubmit() {
    if (this.TodoForm.valid) {
      let todoobj: ITodo = {
        ...this.TodoForm.value, todoid: Date.now.toString()
      }
      this.TodoForm.reset()
      this.todoservice.addtodos(todoobj)
        .subscribe({
          next: data => this.snackbar.opensnackbar(data.msg),
          error: err => this.snackbar.opensnackbar(err.msg)
        })
    }
  }

  patcheditvalue(){
    this.todoservice.Edittodosub$.subscribe({
      next : data =>{
        this.edittodos = data
        this.isInEditMode = true
        this.TodoForm.form.patchValue(data)
      }
    })
  }
  onUpdate(){
    if(this.TodoForm.valid){
      let updatedobj : ITodo = {
        ...this.TodoForm.value,todoid: this.edittodos.todoid
      }
      this.TodoForm.reset()
      this.isInEditMode = false
      this.todoservice.ontodoupdate(updatedobj)
    }
  }

}
