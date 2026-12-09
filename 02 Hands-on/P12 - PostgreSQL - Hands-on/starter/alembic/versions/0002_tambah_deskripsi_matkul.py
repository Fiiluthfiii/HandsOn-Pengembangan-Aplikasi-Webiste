"""Tambah kolom deskripsi pada tabel matkul.

Revision ID: 0002
Revises: 0001
"""
from alembic import op
import sqlalchemy as sa


revision = "0002"
down_revision = "0001"
branch_labels = None
depends_on = None


def upgrade() -> None:
    bind = op.get_bind()
    columns = {column["name"] for column in sa.inspect(bind).get_columns("matkul")}
    if "deskripsi" not in columns:
        op.add_column("matkul", sa.Column("deskripsi", sa.Text(), nullable=True))


def downgrade() -> None:
    bind = op.get_bind()
    columns = {column["name"] for column in sa.inspect(bind).get_columns("matkul")}
    if "deskripsi" in columns:
        op.drop_column("matkul", "deskripsi")
