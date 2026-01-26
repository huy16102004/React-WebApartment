import { extend } from 'umi-request'

const request = extend({
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

export default request
