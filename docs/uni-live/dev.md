# 开发指南

uni直播除了通过[uniCloud控制台操作](./console.md)外，还可以通过代码操作创建推拉流，以下是具体教程

## 启用uni-cloud-live扩展库@use-in-function

uni直播是单独的扩展库，开发者需手动将uni-cloud-live扩展库添加到云函数或云对象的依赖中。

操作步骤：

1. 右键需要添加的云函数或云对象
2. 点击-管理公共模块或扩展库依赖
3. 勾选uni-cloud-live扩展库

![](https://web-ext-storage.dcloud.net.cn/unicloud/docs/202506272057381.png)

## API@api

### 获取uni直播对象实例

**API**: `uniCloud.getLiveManager()`

### 直播流相关接口

#### 创建直播流

**API**：`liveManager.stream.create(name)`

**参数说明**

|参数|类型|默认值|必填|说明|
|---|---|---|---|---|
|name|string|-|是|直播流名称|

**返回值**

|参数|类型|默认值|必填|说明|
|---|---|---|---|---|
|name|string|-|-|直播流名称|

**示例**

```js
const liveManager = uniCloud.getLiveManager()

// 创建直播流 live_2025
await liveMangaer.stream.create('live_2025')
```

#### 获取直播流列表

**API**: `liveManager.stream.list(params: Params)`

**Params参数说明**

|参数|类型|默认值|必填|说明|
|---|---|---|---|---|
|prefix|string|-|否|直播流名称前缀|
|offset|number|0|否|偏移量|
|limit|number|100|否|查询最大数量|
|startedAt|number|-|否|开始时间戳；毫秒级别|
|endedAt|number|-|否|结束时间戳；毫秒级别|

**返回值**

|参数|类型|默认值|必填|说明|
|---|---|---|---|---|
|list|StreamList|[]|否|直播流列表|
|page|number|0|否|当前页面数|
|total|number|0|否|直播流数量|
|pageSize|number|0|否|每页最大查询数|

**StreamList**

|参数|类型|默认值|必填|说明|
|---|---|---|---|---|
|name|string|-|否|直播流名称|
|forbidden|boolean|-|否|直播流是否封禁|
|status|string|-|否|直播流状态；online 在线，offline 离线|
|lastStartAt|number|0|否|最近一次推流时间；unix毫秒时间戳|
|createdAt|number|0|否|创建时间；unix毫秒时间戳|

#### 获取直播流详情

**API**: `liveManager.stream.detail(name: string)`

**参数说明**

|参数|类型|默认值|必填|说明|
|---|---|---|---|---|
|name|string|-|是|直播流名称|

**返回值**

|参数|类型|默认值|必填|说明|
|---|---|---|---|---|
|name|string|-|否|直播流名称|
|forbidden|boolean|false|否|直播流是否封禁|
|localAddr|string|-|否|本地流媒体服务地址|
|remoteAddr|string|-|否|推流客户端地址|
|lastStartAt|number|-|否|最近一次推流时间；unix毫秒时间戳|
|lastStartDomain|string|-|否|最近一次推流域名|
|status|string|-|否|直播流状态；online 在线，offline 离线|

#### 删除直播流

**API**: `liveManager.stream.delete(name: string)`

**参数说明**

|参数|类型|默认值|必填|说明|
|---|---|---|---|---|
|name|string|-|是|直播流名称|

**返回值**

|参数|类型|默认值|必填|说明|
|---|---|---|---|---|
|errMsg|string|-|否|成功提示|

#### 封禁直播流

**API**: `liveManager.stream.forbidden(name: string)`

**参数说明**

|参数|类型|默认值|必填|说明|
|---|---|---|---|---|
|name|string|-|是|直播流名称|

**返回值**

|参数|类型|默认值|必填|说明|
|---|---|---|---|---|
|errMsg|string|-|否|成功提示|

#### 解封直播流

**API**: `liveManager.stream.release(name: string)`

**参数说明**

|参数|类型|默认值|必填|说明|
|---|---|---|---|---|
|name|string|-|是|直播流名称|

**返回值**

|参数|类型|默认值|必填|说明|
|---|---|---|---|---|
|errMsg|string|-|否|成功提示|

#### 断开所有用户连接

**API**: `liveManager.stream.stop(name: string)`

**参数说明**

|参数|类型|默认值|必填|说明|
|---|---|---|---|---|
|name|string|-|是|直播流名称|

**返回值**

|参数|类型|默认值|必填|说明|
|---|---|---|---|---|
|errMsg|string|-|否|成功提示|

#### 生成推流地址

**API**: `liveManager.stream.generatePushUrl(name: string | string[], domain: string)`

**参数说明**

|参数|类型|默认值|必填|说明|
|---|---|---|---|---|
|name|string|string[]|-|是|直播流名称|
|domain|string|-|是|已绑定的推流域名|

**返回值**

|参数|类型|默认值|必填|说明|
|---|---|---|---|---|
|[name]|string|-|否|直播流名称|

**注意**

如域名开启了时间戳鉴权，生成的连接会带上鉴权信息。

**示例**

```js
const liveManager = uniCloud.getLiveManager()

const result = await liveManager.generatePushUrl('live_test', 'rtmp-push.test.com')

/**
 * result
 * {
 *    "live_test": "rtmp://rtmp-push.test.com/xxxxx/live_test"
 * }
 */

```

#### 生成拉流地址

**API**: `liveManager.stream.generatePullUrl(name: string | string[], domain: string)`

**参数说明**

|参数|类型|默认值|必填|说明|
|---|---|---|---|---|
|name|string|string[]|-|是|直播流名称|
|domain|string|-|是|已绑定的拉流域名|

**返回值**

|参数|类型|默认值|必填|说明|
|---|---|---|---|---|
|[name]|string|-|否|直播流名称|

**注意**

如域名开启了时间戳鉴权，生成的连接会带上鉴权信息。

**示例**

```js
const liveManager = uniCloud.getLiveManager()

const result = await liveManager.generatePullUrl('live_test', 'rtmp-pull.test.com')

/**
 * result
 * {
 *    "live_test": "rtmp://rtmp-pull.test.com/xxxxx/live_test"
 * }
 */

```

### 直播域名相关接口

#### 获取推流域名详情

**API**: `liveManager.domain.getPushDomainDetail(domain: string)`

**参数说明**

|参数|类型|默认值|必填|说明|
|---|---|---|---|---|
|domain|string|-|是|已绑定的拉流域名|

**返回值**

|参数|类型|默认值|必填|说明|
|---|---|---|---|---|
|domain|string|-|否|域名|
|cname|string|-|否|CNAME域名|
|type|string|-|否|域名类型|
|auth|PushDomainAuth|-|否|防盗链配置参数|
|enable|boolean|-|否|域名是否启用|
|certId|string|-|否|SSL证书id|
|createdAt|number|-|否|创建时间；毫秒时间戳|
|lastModifiedAt|number|-|否|最后更新时间；毫秒时间戳|

**PushDomainAuth**

|参数|类型|默认值|必填|说明|
|---|---|---|---|---|
|primaryKey|string|-|否|主密钥|
|secondaryKey|string|-|否|副密钥|
|expireSeconds|number|-|否|防盗链过期时间秒数|

#### 获取拉流域名详情

**API**: `liveManager.domain.getPullDomainDetail(domain: string)`

**参数说明**

|参数|类型|默认值|必填|说明|
|---|---|---|---|---|
|domain|string|-|是|已绑定的拉流域名|

**返回值**

|参数|类型|默认值|必填|说明|
|---|---|---|---|---|
|domain|string|-|否|域名|
|cname|string|-|否|CNAME域名|
|type|string|-|否|域名类型|
|auth|PullDomainAuth|-|否|防盗链配置参数|
|enable|boolean|-|否|域名是否启用|
|certId|string|-|否|SSL证书id|
|createdAt|number|-|否|创建时间；毫秒时间戳|
|lastModifiedAt|number|-|否|最后更新时间；毫秒时间戳|

**PullDomainAuth**

|参数|类型|默认值|必填|说明|
|---|---|---|---|---|
|primaryKey|string|-|否|主密钥|
|secondaryKey|string|-|否|副密钥|
|expireSeconds|number|-|否|防盗链过期时间秒数|

#### 上传域名SSL证书

**API**: `liveManager.domain.uploadCertificate(params: Params)`

**Params参数说明**

|参数|类型|默认值|必填|说明|
|---|---|---|---|---|
|certId|string|-|是|证书ID；须保持唯一|
|domain|string|-|是|证书绑定的域名|
|cert|string|-|是|证书内容|
|key|string|-|是|证书私钥|

**返回值**

|参数|类型|默认值|必填|说明|
|---|---|---|---|---|
|errMsg|string|-|否|成功提示|

#### 获取域名SSL证书列表

**API**: `liveManager.domain.listCertificates(params: Params)`

**Params参数说明**

|参数|类型|默认值|必填|说明|
|---|---|---|---|---|
|domain|string|-|是|域名|

**返回值**

|参数|类型|默认值|必填|说明|
|---|---|---|---|---|
|data|Cert[]|-|否|证书列表数据|
|errMsg|string|-|否|成功提示|

**Cert**

|参数|类型|默认值|必填|说明|
|---|---|---|---|---|
|certId|string|-|否|证书ID|
|domain|string|-|否|域名|
|cert|string|-|否|证书内容|
|key|string|-|否|证书私钥|
|effectiveTime|string|-|否|证书生效时间|
|expirationTime|string|-|否|证书过期时间|

#### 删除域名SSL证书

**API**: `liveManager.domain.deleteCertificate(params: Params)`

**Params参数说明**

|参数|类型|默认值|必填|说明|
|---|---|---|---|---|
|certId|string|-|是|证书ID；须保持唯一|
|domain|string|-|是|证书绑定的域名|

**返回值**

|参数|类型|默认值|必填|说明|
|---|---|---|---|---|
|errMsg|string|-|否|成功提示|

#### 更新域名SSL证书

**API**: `liveManager.domain.updateCertificate(params: Params)`

**Params参数说明**

|参数|类型|默认值|必填|说明|
|---|---|---|---|---|
|certId|string|-|是|证书ID；须保持唯一|
|domain|string|-|是|证书绑定的域名|
|cert|string|-|是|证书内容|
|key|string|-|是|证书私钥|

**返回值**

|参数|类型|默认值|必填|说明|
|---|---|---|---|---|
|errMsg|string|-|否|成功提示|


#### 更新推流域名证书

**API**: `liveManager.domain.updatePushDomainCertificate(params: Params)`

**Params参数说明**

|参数|类型|默认值|必填|说明|
|---|---|---|---|---|
|certId|string|-|是|证书ID；上传SSL证书填写的证书ID|
|domain|string|-|是|推流域名|

**返回值**

|参数|类型|默认值|必填|说明|
|---|---|---|---|---|
|certId|string|-|否|更新后的certId|


#### 更新拉流域名证书

**API**: `liveManager.domain.updatePullDomainCertificate(params: Params)`

**Params参数说明**

|参数|类型|默认值|必填|说明|
|---|---|---|---|---|
|certId|string|-|是|证书ID；上传SSL证书填写的证书ID|
|domain|string|-|是|拉流域名|

**返回值**

|参数|类型|默认值|必填|说明|
|---|---|---|---|---|
|certId|string|-|否|更新后的certId|
