import {
  ChatMember,
  ChatMessage,
  ChatRoom,
  GetChatRoomsParams,
  GetChatRoomsResponse,
  PostChatMessageRequest,
  PostChatMessageResponse,
  PostChatRoomRequest,
  PostChatRoomResponse,
} from "@/entities/chat";
import { ChatType } from "@/entities/chat/types"; //순환참조 방지
import { agreementsMock } from "./collaborationMock";
import { usersMock } from "./userMock";

const chatTypes = Object.values(ChatType) as ChatType[];

// 채팅방 mock
export const chatRoomsMock: ChatRoom[] = Array.from({ length: 100 }, (_, i) => {
  const agreement = agreementsMock[i];
  const createdAt = new Date(Date.now() - i * 1000 * 60 * 60).toISOString();

  const room: ChatRoom = {
    id: i + 1,
    type: i % 2 === 0 ? chatTypes[0] : chatTypes[1],
    title: `채팅방 ${i + 1}`,
    agreementsId: agreement?.id ?? null,
    agreements: agreement ?? null,
    chatMember: [],
    chatMessage: [],
    createdAt,
    updatedAt: createdAt,
    deletedAt: null,
  };

  return room;
});

// 채팅 멤버 mock
export const chatMembersMock: ChatMember[] = [];

chatRoomsMock.forEach((room, i) => {
  const memberCount = room.type === ChatType.GROUP ? 3 : 2;
  const members = usersMock.slice(i, i + memberCount);

  members.forEach((user) => {
    const member: ChatMember = {
      id: chatMembersMock.length + 1,
      user,
      userProfileImage: user.profileImageUrl,
      userId: user.id,
      chatRoom: room,
      chatRoomId: room.id,
      lastReadAt: new Date().toISOString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      deletedAt: null,
    };

    chatMembersMock.push(member);
    room.chatMember.push(member);
    user.chatMember.push(member);
  });
});

// 채팅 메시지 mock
export const chatMessagesMock: ChatMessage[] = [];

chatRoomsMock.forEach((room) => {
  const messagesPerRoom = 5;

  for (let j = 0; j < messagesPerRoom; j++) {
    const sender = room.chatMember[j % room.chatMember.length].user;

    const message: ChatMessage = {
      id: chatMessagesMock.length + 1,
      chatRoomId: room.id,
      senderId: sender.id,
      content: `메시지 ${j + 1} (채팅방 ${room.id})`,
      imageUrl: j % 3 === 0 ? "https://placehold.co/300x200/png" : null,
      chatRoom: room,
      user: sender,
      createdAt: new Date(Date.now() - j * 1000 * 60).toISOString(),
      updatedAt: new Date().toISOString(),
      deletedAt: null,
    };

    chatMessagesMock.push(message);
    room.chatMessage.push(message);
    sender.chatMessage.push(message); // 유저에 연결
  }
});

/* ============================================================================
 * MOCK API HANDLER
 * ============================================================================
 */

/**
 * [POST] /chat-rooms
 * 채팅방 생성
 */
export const mockPostChatRooms = (
  request: PostChatRoomRequest
): PostChatRoomResponse => {
  console.log("채팅방 생성 완료", request);

  return {
    data: { id: Math.floor(Math.random() * 10000) },
    resultCode: 999999,
    message: "결과 메세지가 반환됩니다.",
  };
};

/**
 * [GET] /chat-rooms
 * 채팅방 목록 조회
 */
export const mockGetChatRooms = ({
  sort,
  chatRoomId,
  page,
  take,
}: GetChatRoomsParams): GetChatRoomsResponse => {
  let filtered = chatRoomsMock;

  // 특정 채팅방 ID 필터링
  if (chatRoomId !== undefined) {
    filtered = filtered.filter((room) => room.id === chatRoomId);
  }

  // 정렬
  switch (sort) {
    case "CREATED_AT:DESC":
      filtered = filtered.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      break;
  }

  const start = (page - 1) * take;
  const end = start + take;
  const unreadMessageCount = 23;
  const readMemberCount = 13;
  // GetChatRoomsData 구조에 맞게 매핑
  const paginated = filtered.slice(start, end).map((room) => ({
    id: room.id,
    type: room.type,
    title: room.title,
    createdAt: room.createdAt,
    updatedAt: room.updatedAt,
    deletedAt: room.deletedAt ?? null,
    unreadMessageCount: unreadMessageCount,
    chatMember: room.chatMember.map((member) => ({
      id: member.id,
      userId: member.userId,
      userProfileImage: member.userProfileImage,
      chatRoomId: member.chatRoomId,
      lastReadAt: member.lastReadAt ?? "",
      createdAt: member.createdAt,
      updatedAt: member.updatedAt,
      deletedAt: member.deletedAt ?? null,
    })),
    chatMessage: room.chatMessage.map((msg) => ({
      id: msg.id,
      chatRoomId: msg.chatRoomId,
      senderId: msg.senderId,
      content: msg.content ?? "",
      imageUrl: msg.imageUrl ?? "",
      createdAt: msg.createdAt,
      updatedAt: msg.updatedAt,
      deletedAt: msg.deletedAt ?? null,
      readMemberCount: readMemberCount,
    })),
  }));

  return {
    data: paginated,
    meta: {
      currentPage: page,
      currentTake: take,
      totalPage: Math.ceil(filtered.length / take),
      totalCount: filtered.length,
    },
    resultCode: 999999,
    message: "채팅방 목록 조회 성공",
  };
};

/**
 * [POST] /chat-messages
 * 채팅 메세지 생성
 */
export const mockPostChatMessages = (
  request: PostChatMessageRequest
): PostChatMessageResponse => {
  console.log("채팅 메시지 생성 요청", request);

  return {
    data: {
      id: Math.floor(Math.random() * 100000),
    },
    resultCode: 999999,
    message: "채팅 메시지 전송 성공",
  };
};

/**
 * [GET] /chat-rooms/{chatRoomId}
 * 채팅방 상세 정보 조회
 */
export const mockGetChatRoomDetail = (chatRoomId: number) => {
  const room = chatRoomsMock.find((room) => room.id === chatRoomId);
  if (!room) {
    return {
      data: null,
      resultCode: 404,
      message: "채팅방을 찾을 수 없습니다.",
    };
  }

  return {
    data: {
      id: room.id,
      type: room.type,
      title: room.title,
      agreements: room.agreements,
      chatMember: room.chatMember.map((member) => ({
        id: member.id,
        userId: member.userId,
        userProfileImage: member.userProfileImage,
        chatRoomId: member.chatRoomId,
        lastReadAt: member.lastReadAt,
        createdAt: member.createdAt,
        updatedAt: member.updatedAt,
        deletedAt: member.deletedAt,
      })),
    },
    resultCode: 999999,
    message: "채팅방 상세 정보 조회 성공",
  };
};

/**
 * [GET] /chat-rooms/{chatRoomId}/messages
 * 채팅방 메시지 목록 조회
 */
export const mockGetChatRoomMessages = (
  chatRoomId: number,
  page: number,
  take: number
) => {
  const roomMessages = chatMessagesMock.filter(
    (msg) => msg.chatRoomId === chatRoomId
  );

  // 최신 메시지가 먼저 오도록 정렬
  const sortedMessages = roomMessages.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  const start = (page - 1) * take;
  const end = start + take;
  const paginatedMessages = sortedMessages.slice(start, end);

  return {
    data: paginatedMessages.map((msg) => ({
      id: msg.id,
      chatRoomId: msg.chatRoomId,
      senderId: msg.senderId,
      content: msg.content ?? "",
      imageUrl: msg.imageUrl ?? "",
      createdAt: msg.createdAt,
      updatedAt: msg.updatedAt,
      deletedAt: msg.deletedAt ?? null,
      readMemberCount: 13, // 임시 값
    })),
    meta: {
      currentPage: page,
      currentTake: take,
      totalPage: Math.ceil(roomMessages.length / take),
      totalCount: roomMessages.length,
    },
    resultCode: 999999,
    message: "채팅방 메시지 목록 조회 성공",
  };
};
