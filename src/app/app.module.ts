import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AtelierHazemElAyechComponent } from './components/atelier-hazem-el-ayech/atelier-hazem-el-ayech.component';
import { AtelierHazemElAyechFormComponent } from './components/atelier-hazem-el-ayech/atelier-hazem-el-ayech-form.component';
import { AtelierHazemElAyechDetailComponent } from './components/atelier-hazem-el-ayech/atelier-hazem-el-ayech-detail.component';

@NgModule({
  declarations: [
    AppComponent,
    AtelierHazemElAyechComponent,
    AtelierHazemElAyechFormComponent,
    AtelierHazemElAyechDetailComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule
  ],
  providers: [
    provideClientHydration()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
