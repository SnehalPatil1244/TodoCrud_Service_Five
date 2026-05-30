import { Component, OnInit } from '@angular/core';
import { TodoService } from '../../services/todo.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { SnackbarService } from '../../services/snackbar.service';
import { ITodo } from '../../model/todo';
import { GetConfirmationComponent } from '../get-confirmation/get-confirmation.component';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {
TodoArr !: ITodo[]
  constructor(private todoservice : TodoService,
              private matdialog : MatDialog,
              private snackbar : SnackbarService
  ) { }

  ngOnInit(): void {
    this.todoservice.fetchtodos()
    .subscribe({
      next : data =>{
        this.TodoArr = data
      }
    })
  }
  onRemove(todoid : string){
    let config = new MatDialogConfig()
    config.width = '300px'
    config.disableClose = true
    config.data = `Are you Sure ? You Want To Remove this id ${todoid}`

    let matref = this.matdialog.open(GetConfirmationComponent,config)
    matref.afterClosed()
    .subscribe(res =>{
      if(res){
        this.todoservice.ontodoremove(todoid)
        .subscribe({
          next : data => this.snackbar.opensnackbar(data.msg),
          error : err => this.snackbar.opensnackbar(err.msg)
        })
      }
    })
  }

  onEdit(todo : ITodo){
    this.todoservice.Edittodosub$.next(todo)
  }
  trackByfun(index:number,todo : ITodo){
    return todo.todoid
  }

}
