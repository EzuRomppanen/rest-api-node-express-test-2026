# rest-api-node-express-test-2026
## CURL 
**create**
curl -X POST http://localhost:3000/products -H 
"Content-Type: application/json" -d '{"name":"Webbikamera", 
"quantity":40"price":100}'


**read**
curl http://localhost:3000/
curl http://localhost:3000/products
curl http://localhost:3000/products/1

**update**
curl -X POST http://localhost:3000/products/1 -H 
"Content-Type: application/json" -d ' {"quantity":10}'

**delete**
curl -X DELETE http://localpost:3000/products/1