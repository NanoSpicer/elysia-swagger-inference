export default {
  my_example: {
    output: {
      mode: 'tags-split',
      target: 'generated/api.ts',
      schemas: 'generated/models/',
      httpClient: 'fetch',
      client: 'fetch',
      allParamsOptional: true,
      urlEncodeParameters: true,
      prettier: false,
      override: {
        useDates: true
      }
    },

    input: {
      // Please run bun weird_dates before
      target: 'http://localhost:3000/swagger/json',
    },
  }
};