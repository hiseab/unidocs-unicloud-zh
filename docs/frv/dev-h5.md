## H5网页接入实人认证的流程
### 接入概述

本接入方案需要构建网页端和uniCloud(云函数/云对象）与认证服务器连接完成认证。


完整认证流程如下：

```mermaid
sequenceDiagram
  actor user as 用户端
  participant cf as 云函数/云对象
  participant service as 认证服务
  activate user
  user->>+user: 获取设备信息metaInfo
  user->>+cf: 提交姓名、身份证号、metaInfo获取certifyUrl
  cf->>+service: 提交姓名、身份证号、metaInfo、结果页面url(业务定义)获取certifyUrl
  service-->>-cf: 返回certifyUrl
  cf-->>-user: 返回certifyUrl
  user->>+user: 跳转认证地址开始认证
  user->>+service: 认证页面自动提交人脸数据
  service-->>-user: 认证完成跳转结果页携带：认证ID和结果
  user->>+cf: 请求校验认证结果携带：certifyId
  cf->>+service: 请求认证结果
  service-->>-cf: 返回认证结果
  cf-->>-user: 返回最终实人认证结果
  deactivate user
```

#### 网页端

网页端需要构建认证触发页面和结果显示页面：

- 认证触发页面：负责向 uniCloud（云函数/云对象）发起请求，获取 certifyUrl。一旦收到 certifyUrl，页面将跳转到该认证地址，启动实人认证流程。

- 结果显示页面：用户在认证页面完成操作后，会自动跳转到此页面。该页面将接收 certifyId 参数，并使用它再次向 uniCloud 端请求最终的认证结果。



**认证触发页面**
1. 在项目根目录**index.html**文件中引入如下JS文件
```js
     <script type="text/javascript" src="https://cn-shanghai-aliyun-cloudauth.oss-cn-shanghai.aliyuncs.com/web_sdk_js/jsvm_all.js" ></script>

```



2、调用云函数/云对象获取certifyUrl，并在浏览器中加载该链接进行实人认证

```js

  const todo = uniCloud.importObject('uni-face-recognition-co', {
        customUI: true
      })
      
      const metaInfo = window.getMetaInfo()
      todo.getCertifyUrl({
        realName: "xxx",
        idCard: "xxx",
        metaInfo: JSON.stringify(metaInfo)
      }).then(res => {
        if (res.certifyUrl) {
         //获取CertifyUrl后跳转至认证页面
          window.location.href = res.certifyUrl;
        }
      }).catch(e => {
        uni.showToast({
          title: '认证失败，请稍后重试',
          icon: 'none'
        })
      })

```


**结果显示页面**

认证结束后，页面会跳转至调用getCertifyUrl接口时传入的returnUrl（结果显示页面）并携带认证结果数据。
```vue
    <template>
  <view >
    
  </view>
</template>

<script>
export default {
  data() {
    return {
    
      
    }
  },
  onLoad(e) {
	let response = this.$route.query.response
    if (!response) {
        console.log('未获取到认证结果参数')
      return
    }
    try {
      this.response = JSON.parse(response)
    } catch (err) {
      console.log('认证结果参数解析失败')
      return
    }
    if (!this.response || !this.response.extInfo?.certifyId) {
     console.log('认证ID缺失')
      return
    }
    this.getAuthResult()
  },
  methods: {
    getAuthResult() {
      const certifyId = this.response.extInfo.certifyId
      const todo = uniCloud.importObject('uni-face-recognition-co', { customUI: true })
      todo.getAuthResult({ certifyId }).then(res => {
        if (res.authState === 'SUCCESS') {
         console.log('SUCCESS')
        } else {
           console.log('认证未通过')
        }
      }).catch(e => {
        console.log('认证查询失败')
      }).finally(() => {
      })
    }
  }
}
</script>


```



#### uniCloud云函数/云对象
首先在uniCloud服务空间新建一个云函数/云对象，用于处理实人认证业务。创建时，请务必在[管理公共模块或扩展库依赖]中配置uni-cloud-verify扩展库。
![依赖扩展库](https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/rpa/unicloud-frv-edit-extension.jpg)


云函数/云对象中需要调用以下 API：
- 云函数获取实人认证实例：[uniCloud.getFacialRecognitionVerifyManager()](#get-frv-manager)
- 云函数提交姓名、身份证号、metaInfo、结果页面url(业务定义)获取认证地址(certifyUrl)：[frvManager.getCertifyUrl()](#get-certify-url)
- 云函数使用certifyId获取认证结果：[frvManager.getAuthResult()](#get-auth-result)



##### 云函数接口


###### 获取实人认证实例@get-frv-manager

**接口形式**

```js
uniCloud.getFacialRecognitionVerifyManager(Object GetFacialRecognitionVerifyManagerOptions)
```

**参数说明**

**Object GetFacialRecognitionVerifyManagerOptions**

|属性			|类型		|必填	|默认值	|说明																										|
|:-:			|:-:		|:-:	|:-:		|:-:																										|
|requestId|String	|是		|-			|本次云函数请求的requestId															|


**返回值**

此接口返回实人认证实例对象

**示例代码**

- 云函数

```js
exports.main = async (event, context) => {
  const frvManager = uniCloud.getFacialRecognitionVerifyManager({
    requestId: context.requestId,
  
  })
};
```

- 云对象

```js
'use strict';
module.exports = {
  _before() {
    // 本示例写在_before中，可以按需调整到某个方法中
    this.frvManager = uniCloud.getFacialRecognitionVerifyManager({
      requestId: this.getUniCloudRequestId(),
     "
    })
  }
}
```

###### 获取certifyUrl@get-certify-url

**接口形式**

```js
frvManager.getCertifyUrl(Object GetCertifyIdOptions)
```

**参数说明**

**Object GetCertifyIdOptions**

|属性				|类型		|必填	|默认值	|说明													|
|:-:				|:-:		|:-:	|:-:		|:-:													|
|realName		|String	|是		|-			|用户真实姓名									|
|idCard			|String	|是		|-			|用户身份证号									|
|metaInfo		|String	|是		|-			|客户端获取设备信息返回的metaInfo	|			|
|returnUrl      |String |是		|-	       |业务定义 认证结果的回调通知地址，回调请求方式默认为GET，回调地址必须以https开头					|

**返回值**

|字段名		|类型		|必备	|说明																								|
|:-:			|:-:		|:-:	|:-:																								|
|certifyUrl|String	|是		|认证完成跳转结果页|

**示例代码**

云函数

```js
exports.main = async (event, context) => {
  const frvManager = uniCloud.getFacialRecognitionVerifyManager({
    requestId: context.requestId
  })
  const result = await frvManager.getCertifyUrl({
    realName: '张三',
    idCard: 'xxxxxx',
    metaInfo: '{"xx": "xx"}'，
    returnUrl: 'https://xxxx'
  })
  return result
};
```

云对象

```js
module.exports = {
  _before() { // _before是云对象中每个方法运行前都会执行的方法
    this.frvManager = uniCloud.getFacialRecognitionVerifyManager({
      requestId: this.getUniCloudRequestId()
    })
  },
  async getCertifyId() {
    const result = await this.frvManager.getCertifyId({
      realName: '张三',
      idCard: 'xxxxxx',
      metaInfo: '{"xx": "xx"}',
      returnUrl: 'https://xxxx'
    })
    return result
  }
}
```

###### 获取认证结果@get-auth-result

**接口形式**

```js
frvManager.getAuthResult(Object GetAuthResultOptions)
```

**参数说明**

**Object GetAuthResultOptions**

|属性			|类型	|必填	|默认值	|说明																		|
|:-:			|:-:	|:-:	|:-:	|:-:																		|
|certifyId		|String	|是		|-		|认证id																		|

**返回值**

|字段名			|类型		|必备											|说明																																								|
|:-:				|:-:		|:-:											|:-:																																								|
|authState	|String	|是												|人脸检测状态。SUCCESS：检测成功；FAIL：检测失败								|
|score			|Number	|authState为SUCCESS时必备	|活体检测结果分数																																		|
|quality		|Number	|authState为SUCCESS时必备	|人脸图片质量分																																			|
|pictureUrl	|String	|authState为SUCCESS时必备	|实人认证采集的图片链接，此链接为临时链接请勿直接保存到数据库，应下载后自行保存文件	|

::: warning 注意
- 获取 `certifyId` 后，仅在`24`小时内可正常调用`getAuthResult`接口获取认证结果，超过`24`小时后请求该接口将返回`56001 请求记录已过期`错误。
- `certifyId` 成功调用后，无论认证结果是否匹配，都仅可再调用`5`次`getAuthResult`接口获取认证结果，超过`5`次后请求该接口将返回`56002 请求次数已超限`错误。
- `pictureUrl` 照片地址有效期为`15`分钟，从查询时开始计时，如有存储需求请尽快处理。
:::

**示例代码**

云函数

```js
exports.main = async (event, context) => {
  const frvManager = uniCloud.getFacialRecognitionVerifyManager({
    requestId: context.requestId
  })
  const result = await frvManager.getAuthResult({
    certifyId: 'xxxxxx'
  })
  return result
};
```

云对象

```js
module.exports = {
  _before() {
    this.frvManager = uniCloud.getFacialRecognitionVerifyManager({
      requestId: this.getUniCloudRequestId()
    })
  },
  async getAuthResult() {
    const result = await this.frvManager.getAuthResult({
      certifyId: 'xxxxxx'
    })
    return result
  }
}
```

###### 错误处理

可以通过try catch捕获接口抛出的错误，接口抛出的错误为标准的[uni错误对象](https://uniapp.dcloud.net.cn/tutorial/err-spec.html)

具体错误码规范见：[错误码](#err-code)

**示例**

```js
module.exports = {
  _before() {
    this.frvManager = uniCloud.getFacialRecognitionVerifyManager({
      requestId: this.getUniCloudRequestId()
    })
  },
  async getAuthResult() {
    try {
      const result = await this.frvManager.getAuthResult({
        certifyId: 'xxxxxx'
      })
      return result
    } catch (e) {
      if(e.errCode === 50001 || e.errCode === 50002) {
        throw new Error('缺少参数或参数不正确')
      }
      throw e
    }
  }
}
```

##### 接口防刷

由于实人认证涉及费用，为避免其他人盗刷您的余额，您应当谨慎编码，防止漏洞。一般可以通过一个用户每天限制实名次数来实现防刷，未登录用户禁止调用认证接口。如果有更高的安全需求可以使用uni安全网络，可以有效防止伪造客户端请求，[详见](../secure-network.md)

##### 错误码

**云端错误码**

|错误码	|说明													|
|:-:	|:-:													|
|0		|请求成功												|
|50001	|缺少参数												|
|50002	|参数类型、取值不正确									|
|54003	|appId不存在											|
|54004	|服务空间不在白名单中									|
|54020	|请求记录不存在，certifyId无效							|
|54021	|云函数内缺少接口调用凭证，请联系DCloud处理				|
|54022	|服务空间不存在											|
|54100	|实人认证账号余额不足									|
|54101	|费用获取失败，请联系DCloud处理							|
|54102	|金额冻结失败，请联系DCloud处理							|
|55000	|服务器错误，请联系DCloud处理							|
|55001	|Api调用失败，实人认证服务商服务不可用，请联系DCloud处理|
|55023	|尚未开通实人认证										|
|56001	|请求记录已过期											|
|56002	|请求次数已超限											|
|60000	|服务不可用，请联系DCloud处理							|



### 前提条件

1. 使用开发者账号登录[uniCloud控制台](https://unicloud.dcloud.net.cn/) ，选择`实人认证`栏目。在使用此功能前需要完成实名认证，可前往[开发者中心](https://dev.dcloud.net.cn/)完成实名认证。

![](https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/rpa/rpa1674035425.png)

2. 完成实名认证后，阅读uni实人认证服务协议并点击协议下方的“同意协议并开通”按钮，便可开通实人认证服务。

![](https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/rpa/rpa1674039403.png)

3. 实人认证为预付费业务，使用实人认证服务之前，需要先进行充值。点击页面上的“充值”按钮，并输入充值金额进行充值，充值金额最小为1元。

![](https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/rpa/rpa1674040001.png)


4. 在用户完成实名认证后，可以在uniCloud控制台查看实人认证调用记录与统计。

![](https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/rpa/rpa1674040923.png)

但此业务数据量较大，为了维持服务的稳定性，只能查看30天内的某1天的全部调用记录，默认选择当天。

![](https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/rpa/rpa1674041037.png)

系统可查看实人认证每日调用汇总数据，包括每日请求次数、每日请求成功次数、每日计费金额等汇总数据。
