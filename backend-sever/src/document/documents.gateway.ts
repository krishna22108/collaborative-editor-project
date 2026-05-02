/*
import {
  WebSocketGateway,
  WebSocketServer,
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Injectable } from '@nestjs/common';
import { DocumentService } from './document.service';
import { IDocument } from './document.schema';
import { DocumentDto, UpdateDocumentDto } from './document.dto';
import { UserService } from 'src/user/user.service';

@Injectable()
@WebSocketGateway({
  cors: {
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    credentials: true,
  },
})
export class DocumentsGateway
  implements OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer()
  server: Server;

  constructor(
    private readonly documentsService: DocumentService,
    private readonly userService: UserService,
  ) {}

  @SubscribeMessage('send message')
  handleMessage(@MessageBody() clientmsg: string): void {
    this.server.emit('received_message', clientmsg);
  }

  handleConnection(client: Socket) {
    console.log(`Documents gateway - Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    console.log(`Client disconnected: ${client.id}`);
  }
}
*/
