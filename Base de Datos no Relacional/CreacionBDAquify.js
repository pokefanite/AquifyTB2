use('Aquify')

db.createCollection("empresas", {
    "capped": false,
    "validator": {
        "$jsonSchema": {
            "bsonType": "object",
            "title": "empresas",
            "properties": {
                "_id": {
                    "bsonType": "objectId"
                },
                "idEmpresa": {
                    "bsonType": "objectId"
                },
                "razonSocial": {
                    "bsonType": "string"
                },
                "ruc": {
                    "bsonType": "string",
                    "pattern": "^[0-9]{11}$"
                },
                "telefono": {
                    "bsonType": "string"
                },
                "direccion": {
                    "bsonType": "string"
                },
                "tarifas": {
                    "bsonType": "array",
                    "additionalItems": true,
                    "items": {
                        "bsonType": "object",
                        "properties": {
                            "idTarifa": {
                                "bsonType": "objectId"
                            },
                            "idZona": {
                                "bsonType": "objectId"
                            },
                            "tipoCliente": {
                                "bsonType": "string"
                            },
                            "precioPorM3": {
                                "bsonType": "decimal",
                                "exclusiveMinimum": true,
                                "minimum": 0
                            },
                            "fechaVigencia": {
                                "bsonType": "date"
                            }
                        },
                        "additionalProperties": false,
                        "required": [
                            "idTarifa",
                            "idZona",
                            "tipoCliente",
                            "precioPorM3",
                            "fechaVigencia"
                        ]
                    }
                }
            },
            "additionalProperties": false,
            "required": [
                "idEmpresa",
                "razonSocial",
                "ruc",
                "telefono",
                "direccion",
                "tarifas"
            ]
        }
    },
    "validationLevel": "strict",
    "validationAction": "error"
});




db.createCollection("zonas", {
    "capped": false,
    "validator": {
        "$jsonSchema": {
            "bsonType": "object",
            "title": "zonas",
            "properties": {
                "_id": {
                    "bsonType": "objectId"
                },
                "idZona": {
                    "bsonType": "objectId"
                },
                "nombreZona": {
                    "bsonType": "string",
                    "maxLength": 100,
                    "minLength": 1
                },
                "descripcion": {
                    "bsonType": "string"
                },
                "rutas": {
                    "bsonType": "array",
                    "additionalItems": true,
                    "items": {
                        "bsonType": "object",
                        "properties": {
                            "idRuta": {
                                "bsonType": "objectId"
                            },
                            "origen": {
                                "bsonType": "string"
                            },
                            "destino": {
                                "bsonType": "string"
                            },
                            "distancia": {
                                "bsonType": "decimal",
                                "exclusiveMinimum": true,
                                "minimum": 0
                            },
                            "descripcion": {
                                "bsonType": "string"
                            }
                        },
                        "additionalProperties": false,
                        "required": [
                            "idRuta",
                            "origen",
                            "destino",
                            "distancia"
                        ]
                    }
                }
            },
            "additionalProperties": false,
            "required": [
                "idZona",
                "nombreZona",
                "rutas"
            ]
        }
    },
    "validationLevel": "strict",
    "validationAction": "error"
});




db.createCollection("metodosPago", {
    "capped": false,
    "validator": {
        "$jsonSchema": {
            "bsonType": "object",
            "title": "metodosPago",
            "properties": {
                "_id": {
                    "bsonType": "objectId"
                },
                "idMetodoPago": {
                    "bsonType": "objectId"
                },
                "nombreMetodo": {
                    "bsonType": "string"
                }
            },
            "additionalProperties": false,
            "required": [
                "idMetodoPago",
                "nombreMetodo"
            ]
        }
    },
    "validationLevel": "strict",
    "validationAction": "error"
});




db.createCollection("camiones", {
    "capped": false,
    "validator": {
        "$jsonSchema": {
            "bsonType": "object",
            "title": "camiones",
            "properties": {
                "_id": {
                    "bsonType": "objectId"
                },
                "idCamion": {
                    "bsonType": "objectId"
                },
                "idEmpresa": {
                    "bsonType": "objectId"
                },
                "placa": {
                    "bsonType": "string"
                },
                "capacidad": {
                    "bsonType": "decimal",
                    "maximum": 50,
                    "minimum": 1
                },
                "modelo": {
                    "bsonType": "string"
                },
                "estado": {
                    "bsonType": "string",
                    "enum": [
                        "Operativo",
                        "En Mantenimiento",
                        "Fuera de Servicio"
                    ]
                },
                "mantenimientos": {
                    "bsonType": "array",
                    "additionalItems": true,
                    "items": {
                        "bsonType": "object",
                        "properties": {
                            "idMantenimiento": {
                                "bsonType": "objectId"
                            },
                            "tipoMantenimiento": {
                                "bsonType": "string"
                            },
                            "fechaMantenimiento": {
                                "bsonType": "date"
                            },
                            "costo": {
                                "bsonType": "decimal",
                                "minimum": 0
                            },
                            "descripcion": {
                                "bsonType": "string"
                            }
                        },
                        "additionalProperties": false,
                        "required": [
                            "idMantenimiento",
                            "tipoMantenimiento",
                            "fechaMantenimiento",
                            "costo",
                            "descripcion"
                        ]
                    }
                }
            },
            "additionalProperties": false,
            "required": [
                "idCamion",
                "idEmpresa",
                "placa",
                "capacidad",
                "modelo",
                "estado",
                "mantenimientos"
            ]
        }
    },
    "validationLevel": "strict",
    "validationAction": "error"
});




db.createCollection("conductores", {
    "capped": false,
    "validator": {
        "$jsonSchema": {
            "bsonType": "object",
            "title": "conductores",
            "properties": {
                "_id": {
                    "bsonType": "objectId"
                },
                "idConductor": {
                    "bsonType": "objectId"
                },
                "idEmpresa": {
                    "bsonType": "objectId"
                },
                "nombre": {
                    "bsonType": "string"
                },
                "apellido": {
                    "bsonType": "string"
                },
                "telefono": {
                    "bsonType": "string"
                },
                "licencia": {
                    "bsonType": "string"
                },
                "estado": {
                    "bsonType": "string",
                    "enum": [
                        "Activo",
                        "Inactivo"
                    ]
                },
                "turnos": {
                    "bsonType": "array",
                    "additionalItems": true,
                    "items": {
                        "bsonType": "object",
                        "properties": {
                            "idTurno": {
                                "bsonType": "objectId"
                            },
                            "inicioTurno": {
                                "bsonType": "date"
                            },
                            "finTurno": {
                                "bsonType": "date"
                            }
                        },
                        "additionalProperties": false,
                        "required": [
                            "idTurno",
                            "inicioTurno",
                            "finTurno"
                        ]
                    }
                }
            },
            "additionalProperties": false,
            "required": [
                "idConductor",
                "idEmpresa",
                "nombre",
                "apellido",
                "telefono",
                "licencia",
                "estado",
                "turnos"
            ]
        }
    },
    "validationLevel": "strict",
    "validationAction": "error"
});




db.createCollection("clientes", {
    "capped": false,
    "validator": {
        "$jsonSchema": {
            "bsonType": "object",
            "title": "clientes",
            "properties": {
                "_id": {
                    "bsonType": "objectId"
                },
                "idCliente": {
                    "bsonType": "objectId"
                },
                "idZona": {
                    "bsonType": "objectId"
                },
                "idEmpresa": {
                    "bsonType": "objectId"
                },
                "nombre": {
                    "bsonType": "string"
                },
                "telefono": {
                    "bsonType": "string"
                },
                "direccion": {
                    "bsonType": "string"
                },
                "tipoCliente": {
                    "bsonType": "string"
                },
                "estado": {
                    "bsonType": "string",
                    "enum": [
                        "Activo",
                        "Inactivo",
                        "Suspendido"
                    ]
                }
            },
            "additionalProperties": false,
            "required": [
                "idCliente",
                "idZona",
                "idEmpresa",
                "nombre",
                "telefono",
                "direccion",
                "tipoCliente",
                "estado"
            ]
        }
    },
    "validationLevel": "strict",
    "validationAction": "error"
});




db.createCollection("pedidos", {
    "capped": false,
    "validator": {
        "$jsonSchema": {
            "bsonType": "object",
            "title": "pedidos",
            "properties": {
                "_id": {
                    "bsonType": "objectId"
                },
                "idPedido": {
                    "bsonType": "objectId"
                },
                "idEmpresa": {
                    "bsonType": "objectId"
                },
                "cliente": {
                    "bsonType": "object",
                    "properties": {
                        "idCliente": {
                            "bsonType": "objectId"
                        },
                        "nombre": {
                            "bsonType": "string"
                        },
                        "tipoCliente": {
                            "bsonType": "string"
                        }
                    },
                    "additionalProperties": false,
                    "required": [
                        "idCliente",
                        "nombre",
                        "tipoCliente"
                    ]
                },
                "tarifa": {
                    "bsonType": "object",
                    "properties": {
                        "idTarifa": {
                            "bsonType": "objectId"
                        },
                        "idZona": {
                            "bsonType": "objectId"
                        },
                        "tipoCliente": {
                            "bsonType": "string"
                        },
                        "precioPorM3": {
                            "bsonType": "decimal",
                            "exclusiveMinimum": true,
                            "minimum": 0
                        },
                        "fechaVigencia": {
                            "bsonType": "date"
                        }
                    },
                    "additionalProperties": false,
                    "required": [
                        "idTarifa",
                        "idZona",
                        "tipoCliente",
                        "precioPorM3",
                        "fechaVigencia"
                    ]
                },
                "fechaPedido": {
                    "bsonType": "date"
                },
                "volumenSolicitado": {
                    "bsonType": "decimal",
                    "exclusiveMinimum": true,
                    "minimum": 0
                },
                "direccionPedido": {
                    "bsonType": "string"
                },
                "estadoPedido": {
                    "bsonType": "string",
                    "enum": [
                        "Programado",
                        "Pendiente",
                        "Realizado",
                        "Cancelado"
                    ]
                },
                "entregas": {
                    "bsonType": "array",
                    "additionalItems": true,
                    "items": {
                        "bsonType": "object",
                        "properties": {
                            "idEntrega": {
                                "bsonType": "objectId"
                            },
                            "conductor": {
                                "bsonType": "object",
                                "properties": {
                                    "idConductor": {
                                        "bsonType": "objectId"
                                    },
                                    "nombreCompleto": {
                                        "bsonType": "string"
                                    }
                                },
                                "additionalProperties": false,
                                "required": [
                                    "idConductor",
                                    "nombreCompleto"
                                ]
                            },
                            "camion": {
                                "bsonType": "object",
                                "properties": {
                                    "idCamion": {
                                        "bsonType": "objectId"
                                    },
                                    "placa": {
                                        "bsonType": "string"
                                    }
                                },
                                "additionalProperties": false,
                                "required": [
                                    "idCamion",
                                    "placa"
                                ]
                            },
                            "ruta": {
                                "bsonType": "object",
                                "properties": {
                                    "idRuta": {
                                        "bsonType": "objectId"
                                    },
                                    "idZona": {
                                        "bsonType": "objectId"
                                    },
                                    "origen": {
                                        "bsonType": "string"
                                    },
                                    "destino": {
                                        "bsonType": "string"
                                    }
                                },
                                "additionalProperties": false,
                                "required": [
                                    "idRuta",
                                    "idZona",
                                    "origen",
                                    "destino"
                                ]
                            },
                            "fechaEntrega": {
                                "bsonType": "date"
                            },
                            "volumenEntregado": {
                                "bsonType": "decimal",
                                "minimum": 0
                            },
                            "estadoEntrega": {
                                "bsonType": "string",
                                "enum": [
                                    "Pendiente",
                                    "Parcial",
                                    "Realizado",
                                    "Cancelado"
                                ]
                            },
                            "incidencias": {
                                "bsonType": "array",
                                "additionalItems": true,
                                "items": {
                                    "bsonType": "object",
                                    "properties": {
                                        "idIncidencia": {
                                            "bsonType": "objectId"
                                        },
                                        "tipoIncidencia": {
                                            "bsonType": "string"
                                        },
                                        "descripcion": {
                                            "bsonType": "string"
                                        },
                                        "fechaIncidencia": {
                                            "bsonType": "date"
                                        },
                                        "estadoIncidencia": {
                                            "bsonType": "string",
                                            "enum": [
                                                "Pendiente",
                                                "Resuelta"
                                            ]
                                        }
                                    },
                                    "additionalProperties": false,
                                    "required": [
                                        "idIncidencia",
                                        "tipoIncidencia",
                                        "descripcion",
                                        "fechaIncidencia",
                                        "estadoIncidencia"
                                    ]
                                }
                            }
                        },
                        "additionalProperties": false,
                        "required": [
                            "idEntrega",
                            "conductor",
                            "camion",
                            "ruta",
                            "fechaEntrega",
                            "volumenEntregado",
                            "estadoEntrega",
                            "incidencias"
                        ]
                    }
                },
                "pagos": {
                    "bsonType": "array",
                    "additionalItems": true,
                    "items": {
                        "bsonType": "object",
                        "properties": {
                            "idPago": {
                                "bsonType": "objectId"
                            },
                            "metodoPago": {
                                "bsonType": "object",
                                "properties": {
                                    "idMetodoPago": {
                                        "bsonType": "objectId"
                                    },
                                    "nombreMetodo": {
                                        "bsonType": "string"
                                    }
                                },
                                "additionalProperties": false,
                                "required": [
                                    "idMetodoPago",
                                    "nombreMetodo"
                                ]
                            },
                            "fechaPago": {
                                "bsonType": "date"
                            },
                            "monto": {
                                "bsonType": "decimal",
                                "exclusiveMinimum": true,
                                "minimum": 0
                            },
                            "estadoPago": {
                                "bsonType": "string",
                                "enum": [
                                    "Procesado",
                                    "Pendiente",
                                    "Cancelado"
                                ]
                            },
                            "comprobante": {
                                "bsonType": [
                                    "object",
                                    "null"
                                ],
                                "properties": {
                                    "idComprobante": {
                                        "bsonType": "objectId"
                                    },
                                    "numeroComprobante": {
                                        "bsonType": "string"
                                    },
                                    "tipoComprobante": {
                                        "bsonType": "string",
                                        "enum": [
                                            "Boleta",
                                            "Factura"
                                        ]
                                    },
                                    "fechaEmision": {
                                        "bsonType": "date"
                                    }
                                },
                                "additionalProperties": false,
                                "required": [
                                    "idComprobante",
                                    "numeroComprobante",
                                    "tipoComprobante",
                                    "fechaEmision"
                                ]
                            }
                        },
                        "additionalProperties": false,
                        "required": [
                            "idPago",
                            "metodoPago",
                            "fechaPago",
                            "monto",
                            "estadoPago"
                        ]
                    }
                }
            },
            "additionalProperties": false,
            "required": [
                "idPedido",
                "idEmpresa",
                "cliente",
                "tarifa",
                "fechaPedido",
                "volumenSolicitado",
                "direccionPedido",
                "estadoPedido",
                "entregas",
                "pagos"
            ]
        }
    },
    "validationLevel": "strict",
    "validationAction": "error"
});