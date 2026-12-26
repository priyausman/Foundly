'use client';
import {useEffect,useState} from 'react';
import {useRouter} from 'next/navigation';
import {getCurrentUser} from './api';
export function useUser(){const r=useRouter();const[user,setUser]=useState(null);
useEffect(()=>{getCurrentUser().then(u=>u?setUser(u):r.replace('/login'))},[]);return{user,ready:!!user,setUser}}
// loading stays true until data for the CURRENT deps has arrived (prevents reading null data).
export function useLoad(fn,deps=[]){const key=JSON.stringify(deps);const[res,setRes]=useState({key:null,data:null});
const reload=()=>fn().then(x=>setRes({key,data:x}));
useEffect(()=>{reload()},[key]);
return{data:res.data,loading:res.key!==key,reload}}
