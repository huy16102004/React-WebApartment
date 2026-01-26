import { defineConfig } from '@umijs/openapi'

export default defineConfig({
  requestLibPath: "import request from '@/utils/request';",
  schemaPath: 'http://localhost:8000/mock/swagger.json',
  projectName: 'api',
  mock: true,
})
