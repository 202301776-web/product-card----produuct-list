import { Component } from '@angular/core'; 
@Component({ 
selector: 'app-parent', 
templateUrl: './parent.component.html' 
}) 
export class ParentComponent { 
parentMessage = "Hello Child, I am your Parent"; 
} 