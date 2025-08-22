module.exports = {
  proxy: "localhost:3000",
  files: ["public/**/*.*", "views/**/*.*"], 
  port: 3001,
  notify: false,
  open: false
};