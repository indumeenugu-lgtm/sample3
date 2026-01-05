import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
   data="TCS is a software company . This TCS has done multiple international ght projects and this TCS is having good working environment"
  highlightedData=this.data
  // count=0
  searchWord(word:string)
    {
      if (word=='')
      {
        this.highlightedData=this.data
        this.count=0
        return

      }
      let words=this.data.split(" ")
      let newwords:String[]=[]
      let c=0
      for(let w of words)
      {
        if(w.toLocaleLowerCase()==word.toLocaleLowerCase())
        {
          newwords.push(`<mark>${w}</mark>`)
          c++
          
        }
        else
        {
          newwords.push(w)
        }
        this.highlightedData=newwords.join(" ")
        this.count=c
      }

    }   
}

