import { Injectable } from '@angular/core';
import { ITodo, ITodores } from '../model/todo';
import { Observable, of, Subject } from 'rxjs';
import { group } from '@angular/animations';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
Edittodosub$ : Subject<ITodo> = new Subject<ITodo>()
  TodoArr  : Array<ITodo> = [
        {
            todoid: '1',
            title: "delectus aut autem facilis et officia qui",
            completed: false
        },
        {
            todoid: '2',
            title: "quis ut nam facilis et officia qui",
            completed: true
        },
        {
            todoid: '3',
            title: "fugiat veniam minus facilis et officia qui  ",
            completed: false
        },
        {
            todoid: '4',
            title: "et porro tempora facilis et officia qui",
            completed: true
        },
        {
            todoid: '5',
            title: "laboriosam mollitia et enim quasi adipisci quia provident illum",
            completed: false
        },
        {
            todoid: '6',
            title: "qui ullam ratione quibusdam voluptatem quia omnis",
            completed: true
        }
    ]
  constructor() { }

  fetchtodos(): Observable<ITodo[]>{
    return of(this.TodoArr)
  }

  addtodos(todoobj : ITodo) : Observable<ITodores>{
    this.TodoArr.push(todoobj)
    return of({
      msg : `The New Todo Item Is Added Successfully !!`,
      data : todoobj
    })
  }
  ontodoremove(todoid : string) : Observable<ITodores>{
    let getindex = this.TodoArr.findIndex(s => s.todoid === todoid)
   let removeid =  this.TodoArr.splice(getindex,1)
    return of({
      msg : `The Todo Item Is ${removeid[0].todoid} Is Removed Successfully !! `,
      data : removeid[0]
    })
  }

  ontodoupdate(updatedobj : ITodo) : Observable<ITodores>{
    let getindex = this.TodoArr.findIndex(s => s.todoid === updatedobj.todoid)
    this.TodoArr[getindex]= updatedobj
    return of({
      msg : `The Todo Item Is ${updatedobj.todoid} Is Updated Successfully !!`,
      data : updatedobj
    })
  }
}
