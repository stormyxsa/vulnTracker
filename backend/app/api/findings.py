from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import Finding, Project, User
from ..schemas import FindingCreate, FindingOut
from ..deps import get_current_user
from typing import List

router = APIRouter(prefix="/findings", tags=["findings"])

@router.post("/{project_id}", response_model=FindingOut)
def create_finding(project_id: int, payload: FindingCreate, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    project = db.query(Project).filter(Project.id == project_id, Project.owner_id == user.id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    finding = Finding(project_id=project_id, **payload.dict())
    db.add(finding)
    db.commit()
    db.refresh(finding)
    return finding

@router.get("/{project_id}", response_model=List[FindingOut])
def list_findings(project_id: int, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    project = db.query(Project).filter(Project.id == project_id, Project.owner_id == user.id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    return db.query(Finding).filter(Finding.project_id == project_id).order_by(Finding.id.desc()).all()

@router.delete("/{finding_id}")
def delete_finding(finding_id: int, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    finding = db.query(Finding).join(Project, Finding.project_id == Project.id).filter(
        Finding.id == finding_id, Project.owner_id == user.id
    ).first()
    if not finding:
        raise HTTPException(status_code=404, detail="Finding not found")
    db.delete(finding)
    db.commit()
    return {"ok": True}
