import{d as r,e as g,f as h,h as s}from"./chunk-HLIWIHMB.js";var m=(()=>{let e=class e{constructor(){this.filterValue=new r(""),this.sortField=new r(""),this.sortOrder=new r("desc"),this.sortOrders={date:"desc",views:"desc"}}filterItems(t){return t.length===0?[]:this.filterByValue(t).sort((a,i)=>this.sortBy(a,i))}getFilterValue(){return this.filterValue.asObservable()}getSortField(){return this.sortField.asObservable()}setFilterValue(t){this.filterValue.next(t)}setSortField(t){this.toggleSortOrder(t),this.sortField.next(t)}toggleSortOrder(t){this.sortOrders[t]=this.sortOrders[t]==="asc"?"desc":"asc",this.sortOrder.next(this.sortOrders[t])}filterByValue(t){let a=this.filterValue.value;return t.filter(i=>i.snippet.title.toLowerCase().includes(a.toLowerCase()))}sortBy(t,a){let i=this.sortField.value,o=this.sortOrder.value;if(i==="date"){let u=new Date(t.snippet.publishedAt).getTime()-new Date(a.snippet.publishedAt).getTime();return o==="asc"?u:-u}let l=+t.statistics.viewCount-+a.statistics.viewCount;return o==="asc"?l:-l}};e.\u0275fac=function(a){return new(a||e)},e.\u0275prov=s({token:e,factory:e.\u0275fac,providedIn:"root"});let n=e;return n})();var d={kind:"youtube#videoListResponse",etag:'"Fznwjl6JEQdo1MGvHOGaz_YanRU/Cmodw7c5XPTM8Yg3kMXelihxek4"',pageInfo:{totalResults:10,resultsPerPage:10},items:[{kind:"youtube#video",etag:'"Fznwjl6JEQdo1MGvHOGaz_YanRU/tmmI1yiRrmLWlKikXk1gD3TXsUI"',id:"YN8zNnV0sK8",snippet:{publishedAt:"2024-06-11T12:42:19.000Z",channelId:"UCg8ss4xW9jASrqWGP30jXiw",title:"Introduction to Angular - Learning Angular",description:"In this series, learn how to build your first Angular application. Angular is a web framework that allows teams to deliver web apps with confidence. Discover how these tools build scalable applications.",thumbnails:{default:{url:"https://i.ytimg.com/vi/xAT0lHYhHMY/default.jpg",width:120,height:90},medium:{url:"https://i.ytimg.com/vi/xAT0lHYhHMY/mqdefault.jpg",width:320,height:180},high:{url:"https://i.ytimg.com/vi/xAT0lHYhHMY/hqdefault.jpg",width:480,height:360},standard:{url:"https://i.ytimg.com/vi/xAT0lHYhHMY/sddefault.jpg",width:640,height:480},maxres:{url:"https://i.ytimg.com/vi/xAT0lHYhHMY/maxresdefault.jpg",width:1280,height:720}},channelTitle:"Angular",tags:["angular","angular 8","angularjs","js","javascript","rxjs","angular 60 \u043C\u0438\u043D\u0443\u0442","angular 1 \u0447\u0430\u0441","angular 8 1 \u0447\u0430\u0441","\u0432\u043B\u0430\u0434\u0438\u043B\u0435\u043D \u043C\u0438\u043D\u0438\u043D","\u0443\u0440\u043E\u043A\u0438 javascript","angular 2","angular 4","angular \u0443\u0440\u043E\u043A\u0438","\u043A\u0443\u0440\u0441 angular","\u043E\u0441\u043D\u043E\u0432\u044B angular","angular \u0444\u0440\u0435\u0439\u043C\u0432\u043E\u0440\u043A","angular \u0443\u0440\u043E\u043A\u0438 \u0434\u043B\u044F \u043D\u0430\u0447\u0438\u043D\u0430\u044E\u0449\u0438\u0445","\u0443\u0440\u043E\u043A\u0438 angular","angular \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430","\u0430\u043D\u0433\u0443\u043B\u044F\u0440","angular \u0438\u0437\u0443\u0447\u0435\u043D\u0438\u0435","angular \u043A\u0443\u0440\u0441","\u0430\u043D\u0433\u0443\u043B\u044F\u0440 4 \u0443\u0440\u043E\u043A\u0438","angular \u0443\u0440\u043E\u043A\u0438 \u043D\u0430 \u0440\u0443\u0441\u0441\u043A\u043E\u043C"],categoryId:"27",liveBroadcastContent:"none",localized:{title:"Introduction to Angular - Learning Angular",description:"In this series, learn how to build your first Angular application. Angular is a web framework that allows teams to deliver web apps with confidence. Discover how these tools build scalable applications."},defaultAudioLanguage:"en-US"},statistics:{viewCount:"33265",likeCount:"1173",dislikeCount:"26",favoriteCount:"0",commentCount:"170"}},{kind:"youtube#video",etag:'"Fznwjl6JEQdo1MGvHOGaz_YanRU/uto79F2R8W05GFpiUAcLdFGs7PQ"',id:"Fdf5aTYRW0E",snippet:{publishedAt:"2024-05-30T17:46:58.000Z",channelId:"UC29ju8bIPH5as8OGnQzwJyA",title:"Angular Crash Course",description:`In this video we will talk about what Angular is and then jump in and build a small app With Angular 7, looking at most of the fundamental concepts like components, services, modules, etc

Sponsor:
http://www.netlify.com

Code:
https://github.com/bradtraversy/angular-crash-todolist

\u{1F496} Become a Patron: Show support & get perks!
http://www.patreon.com/traversymedia

Website & Udemy Courses
http://www.traversymedia.com

Follow Traversy Media:
https://www.facebook.com/traversymedia
https://www.twitter.com/traversymedia
https://www.instagram.com/traversymedia`,thumbnails:{default:{url:"https://i.ytimg.com/vi/Fdf5aTYRW0E/default.jpg",width:120,height:90},medium:{url:"https://i.ytimg.com/vi/Fdf5aTYRW0E/mqdefault.jpg",width:320,height:180},high:{url:"https://i.ytimg.com/vi/Fdf5aTYRW0E/hqdefault.jpg",width:480,height:360},standard:{url:"https://i.ytimg.com/vi/Fdf5aTYRW0E/sddefault.jpg",width:640,height:480},maxres:{url:"https://i.ytimg.com/vi/Fdf5aTYRW0E/maxresdefault.jpg",width:1280,height:720}},channelTitle:"Traversy Media",tags:["angular","angular 7","angular tutorial","angularjs"],categoryId:"28",liveBroadcastContent:"none",localized:{title:"Angular Crash Course",description:`In this video we will talk about what Angular is and then jump in and build a small app With Angular 7, looking at most of the fundamental concepts like components, services, modules, etc

Sponsor:
http://www.netlify.com

Code:
https://github.com/bradtraversy/angular-crash-todolist

\u{1F496} Become a Patron: Show support & get perks!
http://www.patreon.com/traversymedia

Website & Udemy Courses
http://www.traversymedia.com

Follow Traversy Media:
https://www.facebook.com/traversymedia
https://www.twitter.com/traversymedia
https://www.instagram.com/traversymedia`},defaultAudioLanguage:"en"},statistics:{viewCount:"456979",likeCount:"8213",dislikeCount:"131",favoriteCount:"0",commentCount:"555"}},{kind:"youtube#video",etag:'"Fznwjl6JEQdo1MGvHOGaz_YanRU/6e0k9ik7TThWpqueHGOhTRIN1-A"',id:"k5E2AVpwsko",snippet:{publishedAt:"2024-03-05T16:48:15.000Z",channelId:"UCWv7vMbMWH4-V0ZXdmDpPBA",title:"Angular Tutorial for Beginners: Learn Angular from Scratch | Mosh",description:`\u{1F525}Get the COMPLETE COURSE (60% OFF - LIMITED TIME): https://programmingwithmosh.com/courses/angular

This Angular tutorial teaches you the fundamentals of Angular and TypeScript.

SUBSCRIBE FOR MORE VIDEOS!
https://www.youtube.com/channel/UCWv7vMbMWH4-V0ZXdmDpPBA?sub_confirmation=1


TABLE OF CONTENT 

00:00 Introduction
02:54 What is Angular?
04:54 Architecture of Angular Apps
08:41 Setting Up the Development Environment
11:25 Your First Angular App
13:50 Structure of Angular Projects
20:43 Webpack
23:57 Angular Version History 
27:31 Course Structure
31:55 TypeScript Fundamentals
32:34 What is TypeScript?
34:58 Your First TypeScript Program
37:57 Declaring Variables
42:46 Types
48:29 Type Assertions
51:15 Arrow Functions
52:59 Interfaces
56:54 Classes
01:01:22 Objects
01:05:31 Constructors
01:08:22 Access Modifiers
01:11:18 Access Modifiers in Constructor Parameters
01:12:58 Properties
01:18:15 Modules
01:23:22 Angular Fundamentals
01:23:41 Building Blocks of Angular Apps
01:27:22 Creating Components
01:37:00 Generating Components Using Angular CLI
01:41:40 Templates
01:44:08 Directives
01:47:34 Services
01:52:02 Dependency Injection
01:59:22 Generating Services Using Angular CLI
02:01:32 Exercise
 

STAY IN TOUCH

https://www.facebook.com/programmingwithmosh/
https://twitter.com/moshhamedani`,thumbnails:{default:{url:"https://i.ytimg.com/vi/k5E2AVpwsko/default.jpg",width:120,height:90},medium:{url:"https://i.ytimg.com/vi/k5E2AVpwsko/mqdefault.jpg",width:320,height:180},high:{url:"https://i.ytimg.com/vi/k5E2AVpwsko/hqdefault.jpg",width:480,height:360},standard:{url:"https://i.ytimg.com/vi/k5E2AVpwsko/sddefault.jpg",width:640,height:480},maxres:{url:"https://i.ytimg.com/vi/k5E2AVpwsko/maxresdefault.jpg",width:1280,height:720}},channelTitle:"Programming with Mosh",tags:["learn angular 4","learn angular 4 from scratch","angular4","learn angular","angular tutorial","angular 4","Angular","angular 5","angular 5 course","angular course","angular.js","angularjs","angular 2","angular2","angular 4 tutorial","angular 4 tutorial for beginners","angular tutorial for beginners","angular 4 crash course","angular 4 in 60 minutes","angularjs 4","angular 4 tutorial for beginners step by step","angular js","angularjs tutorial for beginners","angular 6","angular 7"],categoryId:"22",liveBroadcastContent:"none",localized:{title:"Angular Tutorial for Beginners: Learn Angular from Scratch | Mosh",description:`\u{1F525}Get the COMPLETE COURSE (60% OFF - LIMITED TIME): https://programmingwithmosh.com/courses/angular

This Angular tutorial teaches you the fundamentals of Angular and TypeScript.

SUBSCRIBE FOR MORE VIDEOS!
https://www.youtube.com/channel/UCWv7vMbMWH4-V0ZXdmDpPBA?sub_confirmation=1


TABLE OF CONTENT 

00:00 Introduction
02:54 What is Angular?
04:54 Architecture of Angular Apps
08:41 Setting Up the Development Environment
11:25 Your First Angular App
13:50 Structure of Angular Projects
20:43 Webpack
23:57 Angular Version History 
27:31 Course Structure
31:55 TypeScript Fundamentals
32:34 What is TypeScript?
34:58 Your First TypeScript Program
37:57 Declaring Variables
42:46 Types
48:29 Type Assertions
51:15 Arrow Functions
52:59 Interfaces
56:54 Classes
01:01:22 Objects
01:05:31 Constructors
01:08:22 Access Modifiers
01:11:18 Access Modifiers in Constructor Parameters
01:12:58 Properties
01:18:15 Modules
01:23:22 Angular Fundamentals
01:23:41 Building Blocks of Angular Apps
01:27:22 Creating Components
01:37:00 Generating Components Using Angular CLI
01:41:40 Templates
01:44:08 Directives
01:47:34 Services
01:52:02 Dependency Injection
01:59:22 Generating Services Using Angular CLI
02:01:32 Exercise
 

STAY IN TOUCH

https://www.facebook.com/programmingwithmosh/
https://twitter.com/moshhamedani`},defaultAudioLanguage:"en-US"},statistics:{viewCount:"1266085",likeCount:"18342",dislikeCount:"473",favoriteCount:"0",commentCount:"1255"}},{kind:"youtube#video",etag:'"Fznwjl6JEQdo1MGvHOGaz_YanRU/cDwx4Ds5-J9CmiqmazUetzrLZKY"',id:"Rf54BH35yrY",snippet:{publishedAt:"2024-07-04T15:00:12.000Z",channelId:"UCg8ss4xW9jASrqWGP30jXiw",title:"Angular 8 \u041E\u0441\u043D\u043E\u0432\u044B. \u041F\u043E\u043B\u043D\u044B\u0439 \u041A\u0443\u0440\u0441 \u0434\u043B\u044F \u043D\u0430\u0447\u0438\u043D\u0430\u044E\u0449\u0438\u0445",description:`\u041F\u043E\u043B\u043D\u044B\u0439 \u043A\u0443\u0440\u0441 \u043F\u043E Angular 8+:
https://clc.to/angular

\u0414\u043E\u0431\u0430\u0432\u043B\u044F\u0439\u0442\u0435 \u043C\u0435\u043D\u044F \u0432 \u0412\u041A: https://vk.com/vladilen.minin
Telegram: https://teleg.one/js_by_vladilen
Instagram: https://www.instagram.com/vladilen.minin
\u0413\u0440\u0443\u043F\u043F\u0430 \u0412\u041A: https://vk.com/js_by_vladilen

\u041F\u043E\u0434\u0434\u0435\u0440\u0436\u0430\u0442\u044C \u0432\u044B\u043F\u0443\u0441\u043A \u043D\u043E\u0432\u044B\u0445 \u0432\u0438\u0434\u0435\u043E:
\u042F\u0414: https://money.yandex.ru/to/410013757655670
PayPal: https://www.paypal.me/vladilenm 

\u0423\u0440\u043E\u043A \u043F\u043E Angular. \u0412 \u044D\u0442\u043E\u043C \u043A\u0443\u0440\u0441\u0435 \u0432\u044B \u043F\u043E\u0437\u043D\u0430\u043A\u043E\u043C\u0438\u0442\u0435\u0441\u044C \u0441\u043E \u0432\u0441\u0435\u043C\u0438 \u043E\u0441\u043D\u043E\u0432\u043D\u044B\u043C\u0438 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430\u043C\u0438, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u0435\u0441\u0442\u044C \u0432 Angular \u0441 \u043F\u043E\u043B\u043D\u043E\u0433\u043E \u043D\u0443\u043B\u044F

Angular 8 \u041E\u0441\u043D\u043E\u0432\u044B. \u041F\u043E\u043B\u043D\u044B\u0439 \u041A\u0443\u0440\u0441. \u0423\u0440\u043E\u043A \u0434\u043B\u044F \u041D\u043E\u0432\u0438\u0447\u043A\u043E\u0432`,thumbnails:{default:{url:"https://i.ytimg.com/vi/Rf54BH35yrY/default.jpg",width:120,height:90},medium:{url:"https://i.ytimg.com/vi/Rf54BH35yrY/mqdefault.jpg",width:320,height:180},high:{url:"https://i.ytimg.com/vi/Rf54BH35yrY/hqdefault.jpg",width:480,height:360},standard:{url:"https://i.ytimg.com/vi/Rf54BH35yrY/sddefault.jpg",width:640,height:480},maxres:{url:"https://i.ytimg.com/vi/Rf54BH35yrY/maxresdefault.jpg",width:1280,height:720}},channelTitle:"\u0412\u043B\u0430\u0434\u0438\u043B\u0435\u043D \u041C\u0438\u043D\u0438\u043D",tags:["angular","angularjs","js","javascript","\u0443\u0440\u043E\u043A\u0438 angular","angular \u0443\u0440\u043E\u043A\u0438","angular 8","\u043A\u0443\u0440\u0441 angular","angular \u043E\u0441\u043D\u043E\u0432\u044B","\u0432\u043B\u0430\u0434\u0438\u043B\u0435\u043D","\u0432\u043B\u0430\u0434\u0438\u043B\u0435\u043D \u043C\u0438\u043D\u0438\u043D","\u043C\u0438\u043D\u0438\u043D","\u043E\u0441\u043D\u043E\u0432\u044B angular","\u0430\u043D\u0433\u0443\u043B\u044F\u0440","angular 6","angular js","angular \u0443\u0440\u043E\u043A\u0438 \u0434\u043B\u044F \u043D\u0430\u0447\u0438\u043D\u0430\u044E\u0449\u0438\u0445","angular \u0444\u0440\u0435\u0439\u043C\u0432\u043E\u0440\u043A","angular \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430","\u0447\u0442\u043E \u0442\u0430\u043A\u043E\u0435 angular","angular cli","angular \u0443\u0440\u043E\u043A\u0438 \u043D\u0430 \u0440\u0443\u0441\u0441\u043A\u043E\u043C","\u043A\u0443\u0440\u0441\u044B \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F","angular tutorial"],categoryId:"27",liveBroadcastContent:"none",localized:{title:"Angular 8 \u041E\u0441\u043D\u043E\u0432\u044B. \u041F\u043E\u043B\u043D\u044B\u0439 \u041A\u0443\u0440\u0441 \u0434\u043B\u044F \u043D\u0430\u0447\u0438\u043D\u0430\u044E\u0449\u0438\u0445",description:`\u041F\u043E\u043B\u043D\u044B\u0439 \u043A\u0443\u0440\u0441 \u043F\u043E Angular 8+:
https://clc.to/angular

\u0414\u043E\u0431\u0430\u0432\u043B\u044F\u0439\u0442\u0435 \u043C\u0435\u043D\u044F \u0432 \u0412\u041A: https://vk.com/vladilen.minin
Telegram: https://teleg.one/js_by_vladilen
Instagram: https://www.instagram.com/vladilen.minin
\u0413\u0440\u0443\u043F\u043F\u0430 \u0412\u041A: https://vk.com/js_by_vladilen

\u041F\u043E\u0434\u0434\u0435\u0440\u0436\u0430\u0442\u044C \u0432\u044B\u043F\u0443\u0441\u043A \u043D\u043E\u0432\u044B\u0445 \u0432\u0438\u0434\u0435\u043E:
\u042F\u0414: https://money.yandex.ru/to/410013757655670
PayPal: https://www.paypal.me/vladilenm 

\u0423\u0440\u043E\u043A \u043F\u043E Angular. \u0412 \u044D\u0442\u043E\u043C \u043A\u0443\u0440\u0441\u0435 \u0432\u044B \u043F\u043E\u0437\u043D\u0430\u043A\u043E\u043C\u0438\u0442\u0435\u0441\u044C \u0441\u043E \u0432\u0441\u0435\u043C\u0438 \u043E\u0441\u043D\u043E\u0432\u043D\u044B\u043C\u0438 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430\u043C\u0438, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u0435\u0441\u0442\u044C \u0432 Angular \u0441 \u043F\u043E\u043B\u043D\u043E\u0433\u043E \u043D\u0443\u043B\u044F

Angular 8 \u041E\u0441\u043D\u043E\u0432\u044B. \u041F\u043E\u043B\u043D\u044B\u0439 \u041A\u0443\u0440\u0441. \u0423\u0440\u043E\u043A \u0434\u043B\u044F \u041D\u043E\u0432\u0438\u0447\u043A\u043E\u0432`},defaultAudioLanguage:"en-US"},statistics:{viewCount:"14544",likeCount:"573",dislikeCount:"11",favoriteCount:"0",commentCount:"88"}},{kind:"youtube#video",etag:'"Fznwjl6JEQdo1MGvHOGaz_YanRU/_99tEunMszVYvCj2-1aUTKgOoSY"',id:"m0yGx2MGZWg",snippet:{publishedAt:"2024-06-25T07:44:08.000Z",channelId:"UCe_H8hzx9WV7Ca7Ps5gt72Q",title:"\u0427\u0442\u043E \u0442\u0430\u043A\u043E\u0435 Angular. \u041E\u0431\u0437\u043E\u0440 \u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E\u0441\u0442\u0435\u0439",description:"\u0412 \u044D\u0442\u043E\u043C \u0432\u0438\u0434\u0435\u043E \u0440\u0435\u0447\u044C \u043F\u043E\u0439\u0434\u0435\u0442 \u043F\u0440\u043E javascript \u0444\u0440\u0435\u0439\u043C\u0432\u043E\u0440\u043A Angular. \u042F \u0440\u0430\u0441\u0441\u043A\u0430\u0436\u0443 \u0447\u0442\u043E \u0442\u0430\u043A\u043E\u0435 Angular, \u0433\u0434\u0435 \u0438 \u043A\u043E\u0433\u0434\u0430 \u0435\u0433\u043E \u043F\u0440\u0438\u043C\u0435\u043D\u044F\u044E\u0442, \u0430 \u0442\u0430\u043A \u0436\u0435 \u0441\u0434\u0435\u043B\u0430\u044E \u043D\u0435\u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u043E\u0431\u0437\u043E\u0440 \u0435\u0433\u043E \u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E\u0441\u0442\u0435\u0439. \u0420\u0430\u0441\u0441\u043A\u0430\u0436\u0443 \u0447\u0435\u043C \u0444\u0440\u0435\u0439\u043C\u0432\u043E\u0440\u043A \u0441\u043B\u043E\u0436\u0435\u043D \u0434\u043B\u044F \u043D\u043E\u0432\u0438\u0447\u043A\u043E\u0432 \u0438 \u0447\u0435\u043C \u043E\u043D \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u0445\u043E\u0440\u043E\u0448 \u0434\u043B\u044F \u043D\u043E\u0432\u044B\u0445 \u043F\u0440\u043E\u0435\u043A\u0442\u043E\u0432. \u0421\u0435\u0439\u0447\u0430\u0441 \u0434\u043B\u044F \u0442\u043E\u0433\u043E \u0447\u0442\u043E \u0431 \u0441\u0442\u0430\u0442\u044C junior javascript \u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u0447\u0438\u043A\u043E\u043C \u043D\u0443\u0436\u043D\u043E \u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u043E \u0437\u043D\u0430\u0442\u044C \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u0438\u043D \u0444\u0440\u0435\u0439\u043C\u0432\u043E\u0440\u043A js \u0438 \u0430\u043D\u0433\u0443\u043B\u044F\u0440 \u0431\u0443\u0434\u0435\u0442 \u043E\u0442\u043B\u0438\u0447\u043D\u044B\u043C \u0432\u044B\u0431\u043E\u0440\u043E\u043C.",thumbnails:{default:{url:"https://i.ytimg.com/vi/m0yGx2MGZWg/default.jpg",width:120,height:90},medium:{url:"https://i.ytimg.com/vi/m0yGx2MGZWg/mqdefault.jpg",width:320,height:180},high:{url:"https://i.ytimg.com/vi/m0yGx2MGZWg/hqdefault.jpg",width:480,height:360},standard:{url:"https://i.ytimg.com/vi/m0yGx2MGZWg/sddefault.jpg",width:640,height:480},maxres:{url:"https://i.ytimg.com/vi/m0yGx2MGZWg/maxresdefault.jpg",width:1280,height:720}},channelTitle:"Web Developer Blog",tags:["angular","\u0430\u043D\u0433\u0443\u043B\u044F\u0440","angular js","\u0443\u0440\u043E\u043A\u0438 angular","angular \u0443\u0440\u043E\u043A\u0438","angular tutorial","\u0447\u0442\u043E \u0442\u0430\u043A\u043E\u0435 angular","angular \u043E\u0431\u0437\u043E\u0440","angular \u0444\u0440\u0435\u0439\u043C\u0432\u043E\u0440\u043A","js","javascript","web development","angular 6","angular \u043F\u0440\u0438\u043C\u0435\u0440\u044B","angular \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430","\u0441\u0442\u043E\u0438\u0442 \u043B\u0438 \u0443\u0447\u0438\u0442\u044C angular","angular \u0443\u0447\u0438\u0442\u044C","\u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435"],categoryId:"27",liveBroadcastContent:"none",defaultLanguage:"ru",localized:{title:"\u0427\u0442\u043E \u0442\u0430\u043A\u043E\u0435 Angular. \u041E\u0431\u0437\u043E\u0440 \u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E\u0441\u0442\u0435\u0439",description:"\u0412 \u044D\u0442\u043E\u043C \u0432\u0438\u0434\u0435\u043E \u0440\u0435\u0447\u044C \u043F\u043E\u0439\u0434\u0435\u0442 \u043F\u0440\u043E javascript \u0444\u0440\u0435\u0439\u043C\u0432\u043E\u0440\u043A Angular. \u042F \u0440\u0430\u0441\u0441\u043A\u0430\u0436\u0443 \u0447\u0442\u043E \u0442\u0430\u043A\u043E\u0435 Angular, \u0433\u0434\u0435 \u0438 \u043A\u043E\u0433\u0434\u0430 \u0435\u0433\u043E \u043F\u0440\u0438\u043C\u0435\u043D\u044F\u044E\u0442, \u0430 \u0442\u0430\u043A \u0436\u0435 \u0441\u0434\u0435\u043B\u0430\u044E \u043D\u0435\u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u043E\u0431\u0437\u043E\u0440 \u0435\u0433\u043E \u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E\u0441\u0442\u0435\u0439. \u0420\u0430\u0441\u0441\u043A\u0430\u0436\u0443 \u0447\u0435\u043C \u0444\u0440\u0435\u0439\u043C\u0432\u043E\u0440\u043A \u0441\u043B\u043E\u0436\u0435\u043D \u0434\u043B\u044F \u043D\u043E\u0432\u0438\u0447\u043A\u043E\u0432 \u0438 \u0447\u0435\u043C \u043E\u043D \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u0445\u043E\u0440\u043E\u0448 \u0434\u043B\u044F \u043D\u043E\u0432\u044B\u0445 \u043F\u0440\u043E\u0435\u043A\u0442\u043E\u0432. \u0421\u0435\u0439\u0447\u0430\u0441 \u0434\u043B\u044F \u0442\u043E\u0433\u043E \u0447\u0442\u043E \u0431 \u0441\u0442\u0430\u0442\u044C junior javascript \u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u0447\u0438\u043A\u043E\u043C \u043D\u0443\u0436\u043D\u043E \u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u043E \u0437\u043D\u0430\u0442\u044C \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u0438\u043D \u0444\u0440\u0435\u0439\u043C\u0432\u043E\u0440\u043A js \u0438 \u0430\u043D\u0433\u0443\u043B\u044F\u0440 \u0431\u0443\u0434\u0435\u0442 \u043E\u0442\u043B\u0438\u0447\u043D\u044B\u043C \u0432\u044B\u0431\u043E\u0440\u043E\u043C."},defaultAudioLanguage:"ru"},statistics:{viewCount:"43470",likeCount:"1047",dislikeCount:"198",favoriteCount:"0",commentCount:"96"}},{kind:"youtube#video",etag:'"Fznwjl6JEQdo1MGvHOGaz_YanRU/GuGydXnkvpl-L4ntYhAaLNiseZ4"',id:"VAkio68d51A",snippet:{publishedAt:"2019-02-25T00:09:23.000Z",channelId:"UCZ9qFEC82qM6Pk-54Q4TVWA",title:"What is Angular? (Explained for Beginners)",description:`When you're just starting out you are probably wondering "What is Angular exactly? When you ask that question it leads to a lot of concepts that are over your head and don't make sense. So in this video I really want to cover what exactly Angular is and why it's even necessary... all from a beginners point of view.

*** DOWNLOAD THE FREE REPORT ***
For my free report on the five best programming languages in 2019 (for beginners) go to: https://andysterkowitz.com/report`,thumbnails:{default:{url:"https://i.ytimg.com/vi/VAkio68d51A/default.jpg",width:120,height:90},medium:{url:"https://i.ytimg.com/vi/VAkio68d51A/mqdefault.jpg",width:320,height:180},high:{url:"https://i.ytimg.com/vi/VAkio68d51A/hqdefault.jpg",width:480,height:360},standard:{url:"https://i.ytimg.com/vi/VAkio68d51A/sddefault.jpg",width:640,height:480},maxres:{url:"https://i.ytimg.com/vi/VAkio68d51A/maxresdefault.jpg",width:1280,height:720}},channelTitle:"Andy Sterkowitz",tags:["angular","angular 7","angularjs","learn angular","angular.js","angular tutorial for beginners","angular for beginners","angular for dummies","what is angular","what is angular 7","angular2","angular 2","javascript","front end framework","web development","web development 2019","front end framework 2019","what is a front end framework","software development","programming","front end software developer","web developer"],categoryId:"28",liveBroadcastContent:"none",defaultLanguage:"en",localized:{title:"What is Angular? (Explained for Beginners)",description:`When you're just starting out you are probably wondering "What is Angular exactly? When you ask that question it leads to a lot of concepts that are over your head and don't make sense. So in this video I really want to cover what exactly Angular is and why it's even necessary... all from a beginners point of view.

*** DOWNLOAD THE FREE REPORT ***
For my free report on the five best programming languages in 2019 (for beginners) go to: https://andysterkowitz.com/report`},defaultAudioLanguage:"en"},statistics:{viewCount:"57997",likeCount:"1662",dislikeCount:"34",favoriteCount:"0",commentCount:"114"}},{kind:"youtube#video",etag:'"Fznwjl6JEQdo1MGvHOGaz_YanRU/u2qq5ltpXouoIrpkJgGLu8YOIeg"',id:"u1VCxpvDgsk",snippet:{publishedAt:"2018-12-01T15:00:05.000Z",channelId:"UCvuY904el7JvBlPbdqbfguw",title:"\u0423\u0440\u043E\u043A\u0438 Angular \u0434\u043B\u044F \u043D\u0430\u0447\u0438\u043D\u0430\u044E\u0449\u0438\u0445 / #1 - \u0412\u0432\u0435\u0434\u0435\u043D\u0438\u0435 \u0432 Angular",description:`\u041F\u0440\u0438\u0441\u0442\u0443\u043F\u0430\u0435\u043C \u043A \u0438\u0437\u0443\u0447\u0435\u043D\u0438\u044E \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0438 Angular. \u0412 \u0445\u043E\u0434\u0435 \u043A\u0443\u0440\u0441\u0430 \u043C\u044B \u0441\u043E\u0437\u0434\u0430\u0434\u0438\u043C \u043D\u0435\u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u0441\u0430\u0439\u0442 \u0438 \u043D\u0430\u0443\u0447\u0438\u043C\u0441\u044F \u0432\u0441\u0435\u043C \u043E\u0441\u043D\u043E\u0432\u043D\u044B\u043C \u043A\u043E\u043D\u0446\u0435\u043F\u0446\u0438\u044F\u043C \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0438 Angular. \u041C\u044B \u0440\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0438\u043C \u0441\u043E\u0431\u044B\u0442\u0438\u044F, \u043A\u043E\u043C\u043F\u043E\u043D\u0435\u043D\u0442\u044B, \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u0435 \u0444\u043E\u0440\u043C \u0438 \u043C\u043D\u043E\u0433\u043E\u0435 \u0434\u0440\u0443\u0433\u043E\u0435, \u0447\u0442\u043E\u0431\u044B \u0432\u044B \u0432 \u0434\u0430\u043B\u044C\u043D\u0435\u0439\u0448\u0435\u043C \u0441\u0430\u043C\u0438 \u043C\u043E\u0433\u043B\u0438 \u0441\u043E\u0437\u0434\u0430\u0432\u0430\u0442\u044C \u0432\u0435\u0431 \u0441\u0430\u0439\u0442\u044B \u043D\u0430 Angular.

1) \u041A\u0443\u0440\u0441 \u043D\u0430 \u0441\u0430\u0439\u0442\u0435 itProger: https://itproger.com/course/angular
2) Node JS: https://nodejs.org/
3) \u0420\u0435\u0434\u0430\u043A\u0442\u043E\u0440 \u043A\u043E\u0434\u0430: https://atom.io/
4) Angular CLI: https://cli.angular.io/

\u2714 \u0421\u043E\u043E\u0431\u0449\u0435\u0441\u0442\u0432\u043E \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u0438\u0441\u0442\u043E\u0432: https://itproger.com/

\u2714 -------------
\u0412\u0441\u0442\u0443\u043F\u0430\u0439 \u0432 \u0433\u0440\u0443\u043F\u043F\u0443 \u0412\u043A - https://vk.com/prog_life \u{1F680}
\u0413\u0440\u0443\u043F\u043F\u0430 FaceBook - https://goo.gl/XW0aaP

Instagram: https://www.instagram.com/gosha_dudar/
Telegram: http://t.me/itProger_official
Twitter - https://twitter.com/GoshaDudar

- \u0423\u0440\u043E\u043A\u0438 \u043E\u0442 #GoshaDudar \u{1F468}\u{1F3FC}\u200D\u{1F4BB}
- \u0412\u0441\u0435 \u0443\u0440\u043E\u043A\u0438 \u043F\u043E \u0445\u0435\u0448\u0442\u0435\u0433\u0443 #goshaAngular`,thumbnails:{default:{url:"https://i.ytimg.com/vi/u1VCxpvDgsk/default.jpg",width:120,height:90},medium:{url:"https://i.ytimg.com/vi/u1VCxpvDgsk/mqdefault.jpg",width:320,height:180},high:{url:"https://i.ytimg.com/vi/u1VCxpvDgsk/hqdefault.jpg",width:480,height:360},standard:{url:"https://i.ytimg.com/vi/u1VCxpvDgsk/sddefault.jpg",width:640,height:480},maxres:{url:"https://i.ytimg.com/vi/u1VCxpvDgsk/maxresdefault.jpg",width:1280,height:720}},channelTitle:"\u0413\u043E\u0448\u0430 \u0414\u0443\u0434\u0430\u0440\u044C",tags:["angular","angular 6","angular \u0443\u0440\u043E\u043A\u0438","angular node js","angularjs","angularjs \u0443\u0440\u043E\u043A\u0438","\u0434\u043B\u044F \u043D\u0430\u0447\u0438\u043D\u0430\u044E\u0449\u0438\u0445","angular \u0443\u0440\u043E\u043A\u0438 \u043D\u0430 \u0440\u0443\u0441\u0441\u043A\u043E\u043C","\u0412\u0432\u0435\u0434\u0435\u043D\u0438\u0435 \u0432 Angular","\u0447\u0442\u043E \u0442\u0430\u043A\u043E\u0435 angular","\u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 angular","#GoshaDudar","#goshaAngular"],categoryId:"27",liveBroadcastContent:"none",defaultLanguage:"ru",localized:{title:"\u0423\u0440\u043E\u043A\u0438 Angular \u0434\u043B\u044F \u043D\u0430\u0447\u0438\u043D\u0430\u044E\u0449\u0438\u0445 / #1 - \u0412\u0432\u0435\u0434\u0435\u043D\u0438\u0435 \u0432 Angular",description:`\u041F\u0440\u0438\u0441\u0442\u0443\u043F\u0430\u0435\u043C \u043A \u0438\u0437\u0443\u0447\u0435\u043D\u0438\u044E \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0438 Angular. \u0412 \u0445\u043E\u0434\u0435 \u043A\u0443\u0440\u0441\u0430 \u043C\u044B \u0441\u043E\u0437\u0434\u0430\u0434\u0438\u043C \u043D\u0435\u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u0441\u0430\u0439\u0442 \u0438 \u043D\u0430\u0443\u0447\u0438\u043C\u0441\u044F \u0432\u0441\u0435\u043C \u043E\u0441\u043D\u043E\u0432\u043D\u044B\u043C \u043A\u043E\u043D\u0446\u0435\u043F\u0446\u0438\u044F\u043C \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0438 Angular. \u041C\u044B \u0440\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0438\u043C \u0441\u043E\u0431\u044B\u0442\u0438\u044F, \u043A\u043E\u043C\u043F\u043E\u043D\u0435\u043D\u0442\u044B, \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u0435 \u0444\u043E\u0440\u043C \u0438 \u043C\u043D\u043E\u0433\u043E\u0435 \u0434\u0440\u0443\u0433\u043E\u0435, \u0447\u0442\u043E\u0431\u044B \u0432\u044B \u0432 \u0434\u0430\u043B\u044C\u043D\u0435\u0439\u0448\u0435\u043C \u0441\u0430\u043C\u0438 \u043C\u043E\u0433\u043B\u0438 \u0441\u043E\u0437\u0434\u0430\u0432\u0430\u0442\u044C \u0432\u0435\u0431 \u0441\u0430\u0439\u0442\u044B \u043D\u0430 Angular.

1) \u041A\u0443\u0440\u0441 \u043D\u0430 \u0441\u0430\u0439\u0442\u0435 itProger: https://itproger.com/course/angular
2) Node JS: https://nodejs.org/
3) \u0420\u0435\u0434\u0430\u043A\u0442\u043E\u0440 \u043A\u043E\u0434\u0430: https://atom.io/
4) Angular CLI: https://cli.angular.io/

\u2714 \u0421\u043E\u043E\u0431\u0449\u0435\u0441\u0442\u0432\u043E \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u0438\u0441\u0442\u043E\u0432: https://itproger.com/

\u2714 -------------
\u0412\u0441\u0442\u0443\u043F\u0430\u0439 \u0432 \u0433\u0440\u0443\u043F\u043F\u0443 \u0412\u043A - https://vk.com/prog_life \u{1F680}
\u0413\u0440\u0443\u043F\u043F\u0430 FaceBook - https://goo.gl/XW0aaP

Instagram: https://www.instagram.com/gosha_dudar/
Telegram: http://t.me/itProger_official
Twitter - https://twitter.com/GoshaDudar

- \u0423\u0440\u043E\u043A\u0438 \u043E\u0442 #GoshaDudar \u{1F468}\u{1F3FC}\u200D\u{1F4BB}
- \u0412\u0441\u0435 \u0443\u0440\u043E\u043A\u0438 \u043F\u043E \u0445\u0435\u0448\u0442\u0435\u0433\u0443 #goshaAngular`},defaultAudioLanguage:"ru"},statistics:{viewCount:"33896",likeCount:"612",dislikeCount:"37",favoriteCount:"0",commentCount:"50"}},{kind:"youtube#video",etag:'"Fznwjl6JEQdo1MGvHOGaz_YanRU/96JEWzuOaAgaHrcnKhmatlZzPME"',id:"4KBVkQ7b6yk",snippet:{publishedAt:"2024-02-22T15:00:14.000Z",channelId:"UCg8ss4xW9jASrqWGP30jXiw",title:"Top 50 Angular Interview Questions",description:"Angular Interview Masterclass",thumbnails:{default:{url:"https://i.ytimg.com/vi/4KBVkQ7b6yk/default.jpg",width:120,height:90},medium:{url:"https://i.ytimg.com/vi/4KBVkQ7b6yk/mqdefault.jpg",width:320,height:180},high:{url:"https://i.ytimg.com/vi/4KBVkQ7b6yk/hqdefault.jpg",width:480,height:360},standard:{url:"https://i.ytimg.com/vi/4KBVkQ7b6yk/sddefault.jpg",width:640,height:480},maxres:{url:"https://i.ytimg.com/vi/4KBVkQ7b6yk/maxresdefault.jpg",width:1280,height:720}},channelTitle:"Interview Happy",tags:["angular","angularjs","js","javascript","\u0443\u0440\u043E\u043A\u0438 angular","angular \u0443\u0440\u043E\u043A\u0438","angular 8","\u043A\u0443\u0440\u0441 angular","angular \u043E\u0441\u043D\u043E\u0432\u044B","\u0432\u043B\u0430\u0434\u0438\u043B\u0435\u043D","\u0432\u043B\u0430\u0434\u0438\u043B\u0435\u043D \u043C\u0438\u043D\u0438\u043D","\u043C\u0438\u043D\u0438\u043D","\u043E\u0441\u043D\u043E\u0432\u044B angular","angular \u0432\u043E\u043F\u0440\u043E\u0441\u044B","angular \u0438\u043D\u0442\u0435\u0440\u0432\u044C\u044E","\u0441\u043E\u0431\u0435\u0441\u0435\u0434\u043E\u0432\u0430\u043D\u0438\u0435","angular \u0441\u043E\u0431\u0435\u0441\u0435\u0434\u043E\u0432\u0430\u043D\u0438\u0435","\u0432\u043E\u043F\u0440\u043E\u0441\u044B \u043D\u0430 \u0441\u043E\u0431\u0435\u0441\u0435\u0434\u043E\u0432\u0430\u043D\u0438\u0435","angular 6","angular \u0434\u043B\u044F \u043D\u0430\u0447\u0438\u043D\u0430\u044E\u0449\u0438\u0445","angular \u0443\u0440\u043E\u043A\u0438 \u043D\u0430 \u0440\u0443\u0441\u0441\u043A\u043E\u043C"],categoryId:"27",liveBroadcastContent:"none",localized:{title:"Top 50 Angular Interview Questions",description:"Angular Interview Masterclass"},defaultAudioLanguage:"en-US"},statistics:{viewCount:"6824",likeCount:"595",dislikeCount:"10",favoriteCount:"0",commentCount:"126"}},{kind:"youtube#video",etag:'"Fznwjl6JEQdo1MGvHOGaz_YanRU/pvVvPt5cchXjCoSYxodr18lOaEg"',id:"xGgwQvza0Ns",snippet:{publishedAt:"2023-07-31T16:06:13.000Z",channelId:"UCg8ss4xW9jASrqWGP30jXiw",title:"RxJs In Practice Course",description:"In this lessons we will start learning RxJs at the beginning: we are going to start with the most fundamental RxJs concept which is the Stream of Values.",thumbnails:{default:{url:"https://i.ytimg.com/vi/xGgwQvza0Ns/default.jpg",width:120,height:90},medium:{url:"https://i.ytimg.com/vi/xGgwQvza0Ns/mqdefault.jpg",width:320,height:180},high:{url:"https://i.ytimg.com/vi/xGgwQvza0Ns/hqdefault.jpg",width:480,height:360},standard:{url:"https://i.ytimg.com/vi/xGgwQvza0Ns/sddefault.jpg",width:640,height:480},maxres:{url:"https://i.ytimg.com/vi/xGgwQvza0Ns/maxresdefault.jpg",width:1280,height:720}},channelTitle:"Angular University",tags:["angular","angular 8","vladilen","\u0432\u043B\u0430\u0434\u0438\u043B\u0435\u043D","\u0432\u043B\u0430\u0434\u0438\u043B\u0435\u043D \u043C\u0438\u043D\u0438\u043D","angularjs","angular \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430","\u0443\u0440\u043E\u043A\u0438 angular","rxjs","rxjs \u0443\u0440\u043E\u043A\u0438","momentjs","js","javascript","web","frontend","\u0430\u043D\u0433\u0443\u043B\u044F\u0440","angular \u0443\u0440\u043E\u043A\u0438","angular \u0443\u0440\u043E\u043A\u0438 \u0434\u043B\u044F \u043D\u0430\u0447\u0438\u043D\u0430\u044E\u0449\u0438\u0445","\u0441\u043E\u0437\u0434\u0430\u043D\u0438\u0435 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u044F \u043D\u0430 angular 4","angular 60 \u043C\u0438\u043D\u0443\u0442","\u0438\u0437\u0443\u0447\u0435\u043D\u0438\u0435 angular","angular 6","\u0430\u043D\u0433\u0443\u043B\u044F\u0440 7 \u0443\u0440\u043E\u043A\u0438","\u0440\u0435\u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0435 \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435"],categoryId:"27",liveBroadcastContent:"none",localized:{title:"RxJs In Practice Course",description:"In this lessons we will start learning RxJs at the beginning: we are going to start with the most fundamental RxJs concept which is the Stream of Values."},defaultAudioLanguage:"en-US"},statistics:{viewCount:"12128",likeCount:"665",dislikeCount:"11",favoriteCount:"0",commentCount:"156"}},{kind:"youtube#video",etag:'"Fznwjl6JEQdo1MGvHOGaz_YanRU/KuFm1jGNMzgjE2VlAEsPgRVra4o"',id:"G0bBLvWXBvc",snippet:{publishedAt:"2023-09-16T16:53:41.000Z",channelId:"UCsBjURrPoezykLs9EqgamOA",title:"Angular for Beginners - Let's build a Tic-Tac-Toe PWA",description:`Learn the basics of Angular 8 \u{1F680} by building a tic-tac-toe game \u{1F579}\uFE0F from scratch...Then deploy it as an installable progressive web app (PWA). Go beyond the basics \u{1F449}https://fireship.io/courses/angular/

Full Source Code: https://github.com/fireship-io/angular-tic-tac-toe
Angular Docs: https://angular.io/

#angular #pwa #tutorial

Take Angular quizzes \u{1F913}

iOS https://itunes.apple.com/us/app/fireship/id1462592372?mt=8
Android https://play.google.com/store/apps/details?id=io.fireship.quizapp

Upgrade to Fireship PRO at https://fireship.io/pro
Use code lORhwXd2 for 25% off your first payment.`,thumbnails:{default:{url:"https://i.ytimg.com/vi/G0bBLvWXBvc/default.jpg",width:120,height:90},medium:{url:"https://i.ytimg.com/vi/G0bBLvWXBvc/mqdefault.jpg",width:320,height:180},high:{url:"https://i.ytimg.com/vi/G0bBLvWXBvc/hqdefault.jpg",width:480,height:360},standard:{url:"https://i.ytimg.com/vi/G0bBLvWXBvc/sddefault.jpg",width:640,height:480},maxres:{url:"https://i.ytimg.com/vi/G0bBLvWXBvc/maxresdefault.jpg",width:1280,height:720}},channelTitle:"Fireship",tags:["webdev","app development","lesson","tutorial","beginners","beginner","basic","angular tutorial","angular basics","angular for beginners","angular 8","angular components","learn angular"],categoryId:"28",liveBroadcastContent:"none",localized:{title:"Angular for Beginners - Let's build a Tic-Tac-Toe PWA",description:`Learn the basics of Angular 8 \u{1F680} by building a tic-tac-toe game \u{1F579}\uFE0F from scratch...Then deploy it as an installable progressive web app (PWA). Go beyond the basics \u{1F449}https://fireship.io/courses/angular/

Full Source Code: https://github.com/fireship-io/angular-tic-tac-toe
Angular Docs: https://angular.io/

#angular #pwa #tutorial

Take Angular quizzes \u{1F913}

iOS https://itunes.apple.com/us/app/fireship/id1462592372?mt=8
Android https://play.google.com/store/apps/details?id=io.fireship.quizapp

Upgrade to Fireship PRO at https://fireship.io/pro
Use code lORhwXd2 for 25% off your first payment.`},defaultAudioLanguage:"en"},statistics:{viewCount:"56657",likeCount:"2092",dislikeCount:"36",favoriteCount:"0",commentCount:"128"}}]};var A=(()=>{let e=class e{constructor(){this.youtubeResponse=d,this.searchItems=new r([])}getSearchItems(t){if(!t.trim())return[];let a=this.youtubeResponse.items.filter(i=>i.snippet.title.toLowerCase().includes(t.toLowerCase()));return g(a).pipe(h(200))}setSearchItems(t){this.searchItems.next(t)}getResultSearchItems(){return this.searchItems.asObservable()}getAllItems(){return this.youtubeResponse.items}getItem(t){return this.youtubeResponse.items.find(a=>a.id===t)}};e.\u0275fac=function(a){return new(a||e)},e.\u0275prov=s({token:e,factory:e.\u0275fac,providedIn:"root"});let n=e;return n})();export{m as a,A as b};
