# 开发指南

## 启用uni-cloud-ext-mongodb扩展库@use-in-function

使用扩展数据库，开发者需手动将uni-cloud-ext-mongodb扩展库添加到云函数或云对象的依赖中。

操作步骤：

1. 右键需要添加的云函数或云对象
2. 点击-管理公共模块或扩展库依赖
3. 勾选uni-cloud-ext-mongodb扩展库

此处需要补截图

同时还需要在 `uniCloud/database` 目录的修改 package.json 文件（如果没有该文件则新建一个），同时在该文件也声明下启用扩展数据库，具体代码如下：

```js
{
	"name": "clientDB",
	"dependencies": {},
	"extensions": {
		"uni-cloud-ext-database": {}
	}
}
```

## API@api

扩展数据库除了[内置数据库](https://doc.dcloud.net.cn/uniCloud/cf-database.html#get-collection)拥有的API之外，还拥有以下特殊API

### 切换库@switch-database

接口名：待补充

**云端代码**

```js
待补充
```

### 获取原生MongoDB操作对象@get-native-db

接口名：待补充

**云端代码**

```js
待补充
```

**请求参数**

|参数名	|类型		|必填	|默认值	|说明	|
|:-:		|:-:		|:-:	|:-:		|:-		|
|待补充	|string	|是		|-			|	待补充		|

**响应参数**

|字段		|类型	|说明			|
|:-:		|:-:	|:-				|
|待补充	|string| 待补充	|

#### 新建表@create-collection

接口名：待补充

**云端代码**

```js
待补充
```

**请求参数**

|参数名	|类型		|必填	|默认值	|说明	|
|:-:		|:-:		|:-:	|:-:		|:-		|
|待补充	|string	|是		|-			|	待补充		|

**响应参数**

|字段		|类型	|说明			|
|:-:		|:-:	|:-				|
|待补充	|string| 待补充	|

#### 查看所有表名@get-collection-names

接口名：待补充

**云端代码**

```js
待补充
```

**请求参数**

|参数名	|类型		|必填	|默认值	|说明	|
|:-:		|:-:		|:-:	|:-:		|:-		|
|待补充	|string	|是		|-			|	待补充		|

**响应参数**

|字段		|类型	|说明			|
|:-:		|:-:	|:-				|
|待补充	|string| 待补充	|

#### 新建表索引@create-index

接口名：待补充

**云端代码**

```js
待补充
```

**请求参数**

|参数名	|类型		|必填	|默认值	|说明	|
|:-:		|:-:		|:-:	|:-:		|:-		|
|待补充	|string	|是		|-			|	待补充		|

**响应参数**

|字段		|类型	|说明			|
|:-:		|:-:	|:-				|
|待补充	|string| 待补充	|

#### 查看表索引@get-indexes

接口名：待补充

**云端代码**

```js
待补充
```

**请求参数**

|参数名	|类型		|必填	|默认值	|说明	|
|:-:		|:-:		|:-:	|:-:		|:-		|
|待补充	|string	|是		|-			|	待补充		|

**响应参数**

|字段		|类型	|说明			|
|:-:		|:-:	|:-				|
|待补充	|string| 待补充	|

#### 删除表指定索引@drop-index

接口名：待补充

**云端代码**

```js
待补充
```

**请求参数**

|参数名	|类型		|必填	|默认值	|说明	|
|:-:		|:-:		|:-:	|:-:		|:-		|
|待补充	|string	|是		|-			|	待补充		|

**响应参数**

|字段		|类型	|说明			|
|:-:		|:-:	|:-				|
|待补充	|string| 待补充	|

#### 删除表所有索引@drop-indexes

接口名：待补充

**云端代码**

```js
待补充
```

**请求参数**

|参数名	|类型		|必填	|默认值	|说明	|
|:-:		|:-:		|:-:	|:-:		|:-		|
|待补充	|string	|是		|-			|	待补充		|

**响应参数**

|字段		|类型	|说明			|
|:-:		|:-:	|:-				|
|待补充	|string| 待补充	|

#### 查看库列表@list-databases

接口名：待补充

**云端代码**

```js
待补充
```

**请求参数**

|参数名	|类型		|必填	|默认值	|说明	|
|:-:		|:-:		|:-:	|:-:		|:-		|
|待补充	|string	|是		|-			|	待补充		|

**响应参数**

|字段		|类型	|说明			|
|:-:		|:-:	|:-				|
|待补充	|string| 待补充	|

#### 执行查询计划@explain

接口名：待补充

**云端代码**

```js
待补充
```

**请求参数**

|参数名	|类型		|必填	|默认值	|说明	|
|:-:		|:-:		|:-:	|:-:		|:-		|
|待补充	|string	|是		|-			|	待补充		|

**响应参数**

|字段		|类型	|说明			|
|:-:		|:-:	|:-				|
|待补充	|string| 待补充	|

## 授权绑定空间@space-auth

进入[uniCloud控制台](https://unicloud.dcloud.net.cn)，进入扩展数据库首页

![](https://web-ext-storage.dcloud.net.cn/doc/unicloud/ext-mongodb/image/09556a7d-3257-4751-88d7-79d79d44df99.png)

选择对应的数据库，进入详情后，再点击左侧菜单-空间授权管理

![](https://web-ext-storage.dcloud.net.cn/doc/unicloud/ext-mongodb/image/cfec1540-0aef-403e-8534-f3eec4c75243.png)

在弹窗中输入对应的信息，如下图所示

![](https://web-ext-storage.dcloud.net.cn/doc/unicloud/ext-mongodb/image/97f34fdb-3e90-4e5c-88e7-9c1575ac07ca.png)

## 性能监控@monitor

进入扩展数据库详情页，点击左侧菜单-性能监控

![](https://web-ext-storage.dcloud.net.cn/doc/unicloud/ext-mongodb/image/14db148b-4a04-4134-8a01-5583e205958e.png)

## 慢日志查询@slow-log

进入扩展数据库详情页，点击左侧菜单-慢日志查询

**注意：扩展数据库没有慢日志限流，此处显示慢日志是为了方便你优化数据库代码，提升系统响应速度**

![](https://web-ext-storage.dcloud.net.cn/doc/unicloud/ext-mongodb/image/e2c17154-d571-427b-8804-11e024d64e84.png)

## 参数设置@setting

进入扩展数据库详情页，点击左侧菜单-参数设置

![](https://web-ext-storage.dcloud.net.cn/doc/unicloud/ext-mongodb/image/1ad411c7-d739-4f8b-841e-64fef457b8f8.png)

## IP白名单@ip-white

进入扩展数据库详情页，点击左侧菜单-IP白名单设置

![](https://web-ext-storage.dcloud.net.cn/doc/unicloud/ext-mongodb/image/0d62dc80-e2aa-4c29-b3a8-f51519d75742.png)

## 常见问题@question

### 使用扩展数据库后，我原先的项目代码是否需要修改？@q1

不需要修改，只需要关联扩展数据库的扩展库，并重新上传云函数和JQL的JS扩展即可，详情见[启用uni-cloud-ext-mongodb扩展库](#use-in-function)
