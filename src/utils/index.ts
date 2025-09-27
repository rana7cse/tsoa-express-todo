import { Request, Response } from 'express';

export function createHandler(ControllerClass: any, methodName: string) {
  return async (req: Request, res: Response) => {
    const controller = new ControllerClass();
    const result = await controller[methodName](req.params.id, req.body);
    
    switch (req.method) {
      case 'POST':
        res.status(201).json(result);
        break;
      case 'DELETE':
        res.status(204).send();
        break;
      default:
        res.status(200).json(result);
        break;
    }
  };
}
