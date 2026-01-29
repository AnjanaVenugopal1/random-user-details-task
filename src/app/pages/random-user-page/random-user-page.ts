import { Component, OnInit } from '@angular/core';
import { Apiservice } from '../../services/apiservice';

@Component({
  selector: 'app-random-user-page',
  imports: [],
  templateUrl: './random-user-page.html',
  styleUrl: './random-user-page.css',
})
export class RandomUserPage implements OnInit {
  randomuser:any[]=[]
  constructor(private api:Apiservice){}

  ngOnInit(): void {
    this.getUser()
  }

  getUser(){
    this.api.getUserAPI().subscribe({
      next:(res:any)=>{
        console.log(res);
        this.randomuser=res.results

        
      },error:(err:any)=>{
        console.log("Error in fetching!!");
        
      }
    })
  }

}
