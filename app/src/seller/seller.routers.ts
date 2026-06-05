import { Router, type Request, type Response, type NextFunction } from "express";
import { BadRequestError, CustomError, requireAuth, uploadDir, Uploader, type UploaderMIddlewareOptions,} from "@shoppingapp.org/common";
import { sellerService } from "./seller.service.js";

const uploader = new Uploader(uploadDir);
const middlewaresOptions: UploaderMIddlewareOptions = {
    types: ['image/png', 'image/jpeg'],
    fieldName: 'image'
};

const multipleFIlesMiddlleware = uploader.uploadeMultipleFiles(middlewaresOptions);

const router = Router();

router.post('/product/new', requireAuth, multipleFIlesMiddlleware, async (req: Request, res: Response, next: NextFunction) => {
    const { title, price } = req.body;

    if (!req.files) return next(new BadRequestError('Images are required'));

    if(req.uploaderError) return next(new BadRequestError(req.uploaderError.message));

   const product = await sellerService.addProduct({ 
    title, 
    price,
     userId: req.currentUser!.userId, 
     files: req.files});

   res.status(201).send(product);
});

router.post('/product/:id/update', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params;
    const { title, price} = req.body;

    const result = await sellerService.updateProduct({ title, price, 
        userId: req.currentUser!.userId, productId: id as string});

    if ( result instanceof CustomError ) return next(result);

    res.status(200).send(result);
});

router.post('/product/:id/delete', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
     const { id } = req.params;

     const result = await sellerService.deleteProduct({ 
     productId: id as string, userId: req.currentUser!.userId});

     if ( result instanceof CustomError ) return next(result);

     res.status(200).send(true);
});

router.post('/product/:id/add/images', requireAuth, multipleFIlesMiddlleware, async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params;

    if (!req.files) return next(new BadRequestError('Images are required'));

    if(req.uploaderError) return next(new BadRequestError(req.uploaderError.message));

    const result = await sellerService.addImages({ 
     productId: id as string, userId: req.currentUser!.userId, files: req.files});

    if ( result instanceof CustomError ) return next(result);

    res.status(200).send(result);
});

router.post('/product/:id/delete/images', requireAuth, multipleFIlesMiddlleware, async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params;
    const {imagesIds} = req.body;
    const result = await sellerService.deleteImages( 
     {productId: id as string, userId: req.currentUser!.userId, imagesIds });
    
    if ( result instanceof CustomError ) return next(result);

    res.status(200).send(result);  
});



export { router as sellerRouters }