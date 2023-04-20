# mfe-arcgis-api

这是一个 demo，为了演示如何在 ArcGIS JS API 下使用微前端。

微前端方案是使用 webpack5 的特性：Module Federation

## 安装和启动

安装，到各自的文件夹执行安装

``` shell
yarn
```

启动，可以在根目录执行

``` shell
yarn start
```

## 目录结构

根据我对 Monorepo 的理解，目录结构如下:

```
mfe-arcgis-api
├── package.json
├── readme.md
├── api (arcgis js api)
│   ├── src
│   ├── package.json
│   ├── webpack.config.js
│   └── ...
├── host (基座)
│   ├── src
│   ├── package.json
│   ├── webpack.config.js
│   └── ...
└── remote (微前端)
    ├── panel
    │   ├── src
    │   ├── package.json
    │   ├── webpack.config.js
    |   └── ...
    └── sketch
        ├── src
        ├── package.json
        ├── webpack.config.js
        └── ...
```

## 背景
以微前端为题做技术分享。

## 设计思路
host目录为基座，可以为多个项目，如西安项目、青岛项目。端口8000开头。

remote目录为微前端，可以为多个组件，如视频融合、模型编辑等。端口3000开头。

其中视频融合甚至可以写多个版本，如Sketch版、LineOfSight版，那么在exposes的时候，暴露多个即可。

理想的状态是，remote需要安装api，然后独立调试和部署。不需要共享库`api`。

## 解释

1. 为什么要单独写一个`api`仓库?

因为ArcGIS JS API的所有类都是继承自[Accessor](https://developers.arcgis.com/javascript/latest/api-reference/esri-core-Accessor.html)，如果在host和remote/sketch中分别安装和引用API，那么会产生类型检测的报错。

```
”Logger.js:5 [esri.core.Accessor] Accessor#set Assigning an instance of 'esri.geometry.SpatialReference' which is not a subclass of 'esri.geometry.SpatialReference“
```

这个问题可以简单化为：

假设您在文件A.js中定义了一个名为Person的类：

``` javascript
// A.js
export class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  sayHello() {
    console.log(`Hello, my name is ${this.name} and I'm ${this.age} years old.`);
  }
}
```
然后您在文件B.js中定义了另一个名为Person的类，它也有相同的属性和方法：

``` javascript
// B.js
export class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  sayHello() {
    console.log(`Hello, my name is ${this.name} and I'm ${this.age} years old.`);
  }
}
```
现在，如果您在文件C.js中同时导入这两个类，并进行实例化，如下所示：

``` javascript
// C.js
import { Person as PersonA } from './A.js';
import { Person as PersonB } from './B.js';

const personA = new PersonA('Alice', 25);
const personB = new PersonB('Bob', 30);

personA.sayHello(); // 输出 "Hello, my name is Alice and I'm 25 years old."
personB.sayHello(); // 输出 "Hello, my name is Bob and I'm 30 years old."
```
那么这里会出现两个不同的Person类，它们是完全独立的、没有任何关系的类。尽管它们具有相同的名称、属性和方法，但它们是独立定义的，而且在JavaScript中是完全不同的类。

2. 