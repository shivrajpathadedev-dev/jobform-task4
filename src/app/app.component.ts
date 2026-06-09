import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'JobApplicationForm_forth';
  @ViewChild('jobform') jobform!: NgForm

  submited: boolean = false
  obj = {
    htmlval: false,
    cssval: false,
    jsval: false,
    angularval: false
  }

  get checkdata(): boolean {
    return Object.values(this.obj).some(ele => ele)
  }

  onSubmi() {
    this.submited = true;

    if (!this.checkdata) {
      return;
    }

    if (this.jobform.invalid) {
      this.jobform.control.markAllAsTouched();
      return;
    }

    const getconfirm = confirm('The form is valid now save the data...');

    if (getconfirm) {
      this.jobform.reset();
      this.obj = {
        htmlval: false,
        cssval: false,
        jsval: false,
        angularval: false
      };
      this.submited = false;
    }
  }
}