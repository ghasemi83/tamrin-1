import { Routes } from '@angular/router';
import { About } from './+page/about/about';
import { Education } from './+page/education/education';
import { Experience } from './+page/experience/experience';
import { Favorites } from './+page/favorites/favorites';
import { Skils } from './+page/skils/skils';
import { Component } from '@angular/core';
import { NotFound } from './+page/not-found/not-found';



export const routes: Routes = [
    { path: 'about',component:About},
    { path: 'education',component:Education},
    { path: 'experience',component:Experience},
    { path:'favorites' , component:Favorites},
    { path: 'skils',component:Skils},
    { path: '', redirectTo:'/about' ,pathMatch:'full'},
    { path:'**',component:NotFound}
];

