import {Column, DataType, Model, Table} from 'sequelize-typescript';

//* Modelo de datos para la entidad Evento
@Table({
    tableName:'eventos', // nombre de la tabla en la base de datos
    timestamps: true, //  campos de createdAt y updatedAt automaticos
    createdAt: 'created_at',
    updatedAt: 'updated_at'
})

export class Evento extends Model {
    @Column({
        type: DataType.INTEGER,
        autoIncrement: true,
        primaryKey: true
    })
    declare id: number; // id unico de evento, autoincremental y PK

    @Column({
        type: DataType.STRING(150),
        allowNull: false
    })
    declare titulo: string;

    @Column({
        type: DataType.TEXT
    })
    declare descripcion: string;

    @Column({
        type: DataType.DATE,
        allowNull: false
    })
    declare fecha: Date;

    @Column({
        type: DataType.STRING(150),
        allowNull: false
    })
    declare ubicacion: string;

    @Column({
        type: DataType.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0
    })
    declare precio: number;

    @Column({
        type: DataType.BOOLEAN,
        allowNull: false,
        defaultValue: false
    })
    declare publicado: boolean;

    @Column({
        type: DataType.INTEGER,
        allowNull: false
    })
    declare organizador_id: number;

    @Column({
        type: DataType.DATE,
        allowNull: false,
        defaultValue: DataType.NOW
    })
    declare created_at: Date;

    @Column({
        type: DataType.DATE,
        allowNull: false,
        defaultValue: DataType.NOW
    })
    declare updated_at: Date;
}
