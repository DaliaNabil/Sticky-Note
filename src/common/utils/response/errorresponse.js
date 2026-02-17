
import { NODE_ENV } from './../../../../config/config.service.js';

export const ErrorResponse = ({message = "Error" , status = 400 , extra= undefined} = {})=>{
    throw new Error(message, {cause:{status, extra}})
}


export const BadRequestException  = ({message = "BadRequestException"  , extra= undefined} = {})=>{
    throw ErrorResponse({message, status:400 , extra })
}


export const ConflictException = ({message = "ConflictException"  , extra= undefined} = {})=>{
    throw ErrorResponse({message, status:409 , extra })
}

export const UnauthorizedException = ({message = "UnauthorizedException"  , extra= undefined} = {})=>{
    throw ErrorResponse({message, status:401 , extra })
}

export const ForbiddenException = ({message = "ForbiddenException"  , extra= undefined} = {})=>{
    throw ErrorResponse({message, status:403 , extra })
}

export const globalErrorHandling = (error, req,res,next)=>{

    const status = error.cause?.status??500;
    const mood = NODE_ENV=="production"
    const defaulErrorMessage = "something went wrong servererror"
    const displayErrorMessage = error.message||defaulErrorMessage
 
    return res.status(status).json({
        status,
        stack: mood?undefined:error.stack,
        errorMessage:mood?status==500?defaulErrorMessage:displayErrorMessage :displayErrorMessage
    })
}