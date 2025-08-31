import {
  collection,
  addDoc,
  getDoc,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  query,
  where,
  DocumentData,
} from "firebase/firestore";
import { db } from "../../data-access/firestore";
import { ITasksGateway } from "./gateway.interface";
import { TaskArgs, TaskDto, TaskPriority, TaskRdo, TaskStatus } from "./types"; // your firebase config file

const TASKS_COLLECTION = "tasks";

export class TasksGateway implements ITasksGateway {
  public search = async (args?: TaskArgs): Promise<TaskRdo[]> => {
    let q: any = collection(db, TASKS_COLLECTION);

    const filters: any[] = [];
    if (args?.status?.length) {
      if (args.status.length === 1) {
        filters.push(where("status", "==", args.status[0]));
      } else {
        filters.push(where("status", "in", args.status));
      }
    }

    if (args?.priority?.length) {
      if (args.priority.length === 1) {
        filters.push(where("priority", "==", args.priority[0]));
      } else {
        filters.push(where("priority", "in", args.priority));
      }
    }

    if (args?.dueDate) {
      filters.push(where("dueDate", "<=", args.dueDate));
    }

    if (filters.length > 0) {
      q = query(q, ...filters);
    }

    const snapshot = await getDocs(q);
    return snapshot.docs.map(this.mapDocToRdo);
  };

  public get = async (id: string): Promise<TaskRdo> => {
    const docRef = doc(db, TASKS_COLLECTION, id);
    const docSnap = await getDoc(docRef);
    if (!docSnap.exists()) {
      throw new Error(`Task with id ${id} not found`);
    }
    return this.mapDocToRdo(docSnap);
  };

  public create = async (payload: TaskDto): Promise<TaskRdo> => {
    const docRef = await addDoc(collection(db, TASKS_COLLECTION), payload);
    const docSnap = await getDoc(docRef);
    return this.mapDocToRdo(docSnap);
  };

  public update = async (id: string, payload: TaskDto): Promise<TaskRdo> => {
    const docRef = doc(db, TASKS_COLLECTION, id);
    await updateDoc(docRef, payload);
    const updatedDoc = await getDoc(docRef);
    return this.mapDocToRdo(updatedDoc);
  };

  public delete = async (id: string): Promise<void> => {
    const docRef = doc(db, TASKS_COLLECTION, id);
    await deleteDoc(docRef);
  };

  private mapDocToRdo = (docSnap: DocumentData): TaskRdo => {
    const data = docSnap.data();
    return {
      id: docSnap.id,
      title: data.title,
      description: data.description,
      status: data.status as TaskStatus,
      priority: data.priority as TaskPriority,
      dueDate: data.dueDate,
      createdAt: data.createdAt,
      updatedAt: data.updatedAt,
    };
  };
}
