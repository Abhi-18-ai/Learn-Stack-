import image1 from '../assets/1.jpg';
import image2 from '../assets/2.jpg';

import logo from '../assets/learn stack.png';
import imagea from '../assets/a.jpg';
import imageb from '../assets/b.png';
import imagef from '../assets/f.jpg';
import imagehr from '../assets/hr.png';
import p1 from '../assets/p1.jpg';
import p2 from '../assets/p2.jpg';
import p3 from '../assets/p3.jpg';
import p4 from '../assets/p4.jpg';
import p5 from '../assets/p5.jpg';
import p6 from '../assets/p6.jpg';

import { FaBullhorn,FaCode,FaMobileAlt,FaPaintBrush } from 'react-icons/fa';

export const assets = {
    imagea,
    imageb,
    imagef,
    imagehr,
    logo,
    image1,
    image2,
    p1,
    p2,
    p3,
    p4,
    p5,
    p6,
}

export const teams = [
   {
    image:p4,
    name:'Healy Carter',
    designation:'CEO,Founder'
   },
   {
    image:p1,
    name:'John Adam',
    designation:'Director'
   },
   {
    image:p2,
    name:'Lean paul',
    designation:'Director'
   },
   {
    image:p3,
    name:'Ava',
    designation:'CA'
   },
   {
    image:p6,
    name:'Daisy Luna',
    designation:'HR'
   }
];

export const service =[
    {
      id:1,
      title:"web development",
      icon:FaCode,
      description:"Design and develop scalable, user-friendly web applications."  
    },
    {
        id:2,
        title:"Machine Learning",
        icon:FaPaintBrush,
        description:"Build intelligent systems using data-driven machine learning models"
    },
    {
      id:3,
      title:"Data Science",
      icon:FaBullhorn,
      description:"Analyze data to drive smarter business decisions."
    },
    {
        id:4,
        title:"App Development",
      icon:FaMobileAlt,
      description:"Design and develop scalable Android and iOS applications"
    }
];

export const workItems = [
    {
        id:1,
        image:imagef,
        title:"Web Development",
        description:"Design and develop scalable, user-friendly web applications."
    },
    {
        id:2,
        image:imagef,
        title:"Machine Learning",
        description:"Build intelligent systems using data-driven machine learning models."
    },
    {
        id:3,
        image:imagef,
        title:"mobile App",
        description:"Build modern apps that users love"
    },
    {
        id:4,
        image:imagef,
        title:"Data Science",
        description:"Design. Develop. Deploy mobile applications"
    },
    {
        id:5,
        image:imagef,
        title:"Software testing",
        description:"Build real-world mobile apps from scratch."
    },
    {
        id:5,
        image:imagef,
        title:"Data Analyst",
        description:"Turn ideas into powerful mobile experiences"
    }
];