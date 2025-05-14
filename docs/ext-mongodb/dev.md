# 开发指南

## 启用uni-cloud-ext-mongodb扩展库@use-in-function

扩展存储是单独的扩展库，开发者需手动将uni-cloud-ext-mongodb扩展库添加到云函数或云对象的依赖中。

操作步骤：

1. 右键需要添加的云函数或云对象
2. 点击-管理公共模块或扩展库依赖
3. 勾选uni-cloud-ext-mongodb扩展库

此处需要补截图

## API@api

扩展数据库除了[内置数据库](https://doc.dcloud.net.cn/uniCloud/cf-database.html#get-collection)拥有的API之外，还拥有以下特殊API

### 获取原生MongoDB操作对象@getdb

接口名：待补充

**云端代码**

```js
待补充
```

**请求参数**

|参数名	|类型		|必填	|默认值	|说明	|
|:-:		|:-:		|:-:	|:-:		|:-		|
|待补充	|string	|是		|-			|	流量统计数据		|

**响应参数**

|字段		|类型	|说明			|
|:-:		|:-:	|:-				|
|待补充	|string| 流量统计数据	|

## 常见问题@question

### 使用扩展数据库后，我原先的项目代码是否需要修改？@q1

不需要修改，只需要关联扩展数据库的扩展库，并重新上传云函数和JQL的JS扩展即可
