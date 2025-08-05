// 统一响应格式
class Response {
  static success(data = null, message = "success") {
    return {
      code: 200,
      message,
      data,
    };
  }

  static error(message = "请求失败", code = 400) {
    return {
      code,
      message,
      data: null,
    };
  }

  static unauthorized(message = "未授权访问") {
    return {
      code: 401,
      message,
      data: null,
    };
  }

  static forbidden(message = "禁止访问") {
    return {
      code: 403,
      message,
      data: null,
    };
  }

  static notFound(message = "资源不存在") {
    return {
      code: 404,
      message,
      data: null,
    };
  }

  static serverError(message = "服务器内部错误") {
    return {
      code: 500,
      message,
      data: null,
    };
  }
}

module.exports = Response;
