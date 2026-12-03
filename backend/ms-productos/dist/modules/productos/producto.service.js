"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductoService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const producto_entity_1 = require("./entities/producto.entity");
const categoria_entity_1 = require("../categorias/entities/categoria.entity");
let ProductoService = class ProductoService {
    constructor(productoRepo, categoriaRepo) {
        this.productoRepo = productoRepo;
        this.categoriaRepo = categoriaRepo;
    }
    async findAll() {
        return this.productoRepo.find({
            relations: ['category'],
            order: { id: 'ASC' },
        });
    }
    async findOne(id) {
        const producto = await this.productoRepo.findOne({
            where: { id },
            relations: ['category'],
        });
        if (!producto) {
            throw new common_1.NotFoundException('Producto no encontrado');
        }
        return producto;
    }
    async resolverCategoria(categoryId, categoriaNombre) {
        let resolvedId = categoryId;
        let resolvedNombre = categoriaNombre;
        if (resolvedId !== undefined && resolvedId !== null) {
            const cat = await this.categoriaRepo.findOne({ where: { id: resolvedId } });
            if (!cat) {
                throw new common_1.NotFoundException(`La categoría con id ${resolvedId} no existe`);
            }
            if (!resolvedNombre) {
                resolvedNombre = cat.nombre;
            }
        }
        else if (resolvedNombre) {
            const cat = await this.categoriaRepo.findOne({
                where: { nombre: resolvedNombre },
            });
            if (cat) {
                resolvedId = cat.id;
            }
        }
        return {
            category_id: resolvedId,
            categoria: resolvedNombre,
        };
    }
    async create(dto) {
        if (!dto.nombre || dto.precio === undefined || dto.precio === null) {
            throw new common_1.BadRequestException('Los campos nombre y precio son obligatorios.');
        }
        if (Number(dto.precio) < 0) {
            throw new common_1.BadRequestException('El precio no puede ser negativo.');
        }
        const { category_id, categoria } = await this.resolverCategoria(dto.category_id, dto.categoria);
        const nuevo = this.productoRepo.create({
            nombre: dto.nombre,
            descripcion: dto.descripcion,
            precio: Number(dto.precio),
            disponible: dto.disponible ?? true,
            category_id,
            categoria,
        });
        const guardado = await this.productoRepo.save(nuevo);
        return {
            mensaje: 'Producto creado correctamente',
            producto: guardado,
        };
    }
    async update(id, dto) {
        const producto = await this.findOne(id);
        if (dto.precio !== undefined && Number(dto.precio) < 0) {
            throw new common_1.BadRequestException('El precio no puede ser negativo.');
        }
        if (dto.category_id !== undefined || dto.categoria !== undefined) {
            const nextCategoryId = dto.category_id !== undefined ? dto.category_id : producto.category_id;
            const nextCategoriaNombre = dto.categoria !== undefined ? dto.categoria : undefined;
            const { category_id, categoria } = await this.resolverCategoria(nextCategoryId, nextCategoriaNombre);
            producto.category_id = category_id;
            producto.categoria = categoria;
        }
        if (dto.nombre !== undefined)
            producto.nombre = dto.nombre;
        if (dto.descripcion !== undefined)
            producto.descripcion = dto.descripcion;
        if (dto.precio !== undefined)
            producto.precio = Number(dto.precio);
        if (dto.disponible !== undefined)
            producto.disponible = dto.disponible;
        await this.productoRepo.save(producto);
        return {
            mensaje: 'Producto actualizado correctamente',
            producto,
        };
    }
    async remove(id) {
        const result = await this.productoRepo.delete(id);
        if (result.affected === 0) {
            throw new common_1.NotFoundException('Producto no encontrado');
        }
        return { mensaje: 'Producto eliminado correctamente' };
    }
};
exports.ProductoService = ProductoService;
exports.ProductoService = ProductoService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(producto_entity_1.ProductoEntity)),
    __param(1, (0, typeorm_1.InjectRepository)(categoria_entity_1.CategoriaEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], ProductoService);
//# sourceMappingURL=producto.service.js.map